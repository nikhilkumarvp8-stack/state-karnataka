"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type {
  ExpressionSpecification,
  IControl,
  Map as MapLibreMap,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import ConstituencyPanel, { type PanelItem } from "./ConstituencyPanel";
import MapViewSwitch, { type MapView } from "./MapViewSwitch";
import ConstituencySearch from "./ConstituencySearch";
import PartyLegend from "./PartyLegend";
import { loadSeatResults, type SeatResultsData } from "./SeatResults";
import { NEUTRAL_COLOUR, partyColour } from "@/lib/party-colours";
import { constituencies, constituencyPath, findByNumber, findBySlug, placeName } from "@/lib/constituencies";
import { LOK_SABHA_PATH, findLokSabhaByNumber, findLokSabhaBySlug, lokSabhaPath, lokSabhaSeats } from "@/lib/loksabha";
import { localePath, splitLocale } from "@/lib/i18n/config";
import { format } from "@/lib/i18n/format";
import { useI18n } from "./I18nProvider";

// Layer 1: the base map. A free, light-coloured map from OpenFreeMap.
// No API key, no cookies. Its credit ("OpenFreeMap © OpenMapTiles Data from
// OpenStreetMap") is added to the map automatically by MapLibre.
const BASE_MAP_STYLE = "https://tiles.openfreemap.org/styles/positron";

// Our own data, served from public/data
const ASSEMBLY_DATA = "/data/karnataka-assembly.geojson";
const LOK_SABHA_DATA = "/data/karnataka-loksabha.geojson";
// Lok Sabha seats are big, so their names show from a lower zoom
const LS_NAMES_MIN_ZOOM = 5.8;

// Karnataka's edges: [west, south] and [east, north], in longitude/latitude
const KARNATAKA: [[number, number], [number, number]] = [
  [74.05, 11.55],
  [78.6, 18.5],
];
// Dragging limit: the centre of the map must stay inside Karnataka's edges
// plus this margin (in degrees, about 50 km). So you can look around the
// border, but never lose Karnataka. This works on any screen size.
const CENTRE_MARGIN = 0.5;
// The furthest you can zoom out (about "the whole of South India")
const MIN_ZOOM = 4.5;

// Constituency names appear only when zoomed in at least this far
// (the whole state is about zoom 5.5–6), so the map doesn't look cluttered.
const NAMES_MIN_ZOOM = 7.5;

// How the map fits Karnataka on opening and when "Reset view" is pressed
const FIT_PADDING = 24;

const RED = "#c8102e";
const DARK_RED = "#7a0a1c";
const LIGHT_YELLOW = "#fff3c4";
const GOLD = "#ffcd00";

// MapLibre "feature state": small notes attached to one shape.
//   hover    – the mouse is over it (computers only)
//   selected – it was clicked or tapped, and its details panel is open
const IS_HIGHLIGHTED: ExpressionSpecification = [
  "any",
  ["boolean", ["feature-state", "hover"], false],
  ["boolean", ["feature-state", "selected"], false],
];

// How strongly party colours are drawn over the base map. The same for every
// party (scripts/colour-checks.mjs tests the colours at this strength).
const PARTY_FILL_OPACITY = 0.7;
const INK = "#1c1917";

// The map's colours. With party colours on, each constituency is filled with the
// colour of its current MLA's party, with white borders and a dark border when
// hovered or selected (so the highlight never looks like a party colour).
// Off (or while the results load): the plain yellow map with red borders.
function mapPaint(
  holders: Record<string, { party: string }> | null, // seat number -> its MLA or MP
  coloursOn: boolean,
  numberProperty: "ac_no" | "pc_no" = "ac_no",
) {
  if (!coloursOn || !holders) {
    return {
      fill: ["case", IS_HIGHLIGHTED, GOLD, LIGHT_YELLOW] as ExpressionSpecification,
      fillOpacity: ["case", IS_HIGHLIGHTED, 0.55, 0.5] as ExpressionSpecification,
      outline: RED,
      highlight: RED,
    };
  }
  // ["match", constituency number, [numbers of party A], colour A, ..., otherwise]
  const byParty = new Map<string, number[]>();
  for (const [seatNo, holder] of Object.entries(holders)) {
    byParty.set(holder.party, [...(byParty.get(holder.party) ?? []), Number(seatNo)]);
  }
  const match: unknown[] = ["match", ["to-number", ["get", numberProperty]]];
  for (const [party, numbers] of byParty) match.push(numbers, partyColour(party).fill);
  match.push(NEUTRAL_COLOUR.fill);
  return {
    fill: match as ExpressionSpecification,
    fillOpacity: ["case", IS_HIGHLIGHTED, 0.9, PARTY_FILL_OPACITY] as ExpressionSpecification,
    outline: "#ffffff",
    highlight: INK,
  };
}

export default function ConstituencyMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const highlightedRef = useRef<string | null>(null); // which one has "selected" on the map, e.g. "ac67" or "pc21"

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  // Election results (for party colours, the legend and the hover label), and
  // whether party colours are switched on
  const [results, setResults] = useState<SeatResultsData | null>(null);
  const [coloursOn, setColoursOn] = useState(true);
  const resultsRef = useRef<SeatResultsData | null>(null);

  // ---- The view and what is selected come from the web address ------------
  // /explore                              Assembly view, nothing selected
  // /explore/ron                          Assembly view, Ron (67) selected
  // /explore/lok-sabha                    Lok Sabha view, nothing selected
  // /explore/lok-sabha/bangalore-central  Lok Sabha view, Bangalore Central selected
  // Unknown addresses select nothing (only slugs in the two lists are accepted).
  const { locale, t } = useI18n();
  // The address without "/kn" in front, so the same rules work in both languages
  const pathname = splitLocale(usePathname()).path;
  const router = useRouter();
  const view: MapView = pathname === LOK_SABHA_PATH || pathname.startsWith(`${LOK_SABHA_PATH}/`) ? "loksabha" : "assembly";
  const slug = view === "assembly" && pathname.startsWith("/explore/") ? pathname.slice("/explore/".length) : null;
  const pcSlug = pathname.startsWith(`${LOK_SABHA_PATH}/`) ? pathname.slice(LOK_SABHA_PATH.length + 1) : null;
  const selectedId = (slug && findBySlug(slug)?.ac_no) || null;
  const selectedPc = (pcSlug && findLokSabhaBySlug(pcSlug)?.pc_no) || null;
  const currentAc = selectedId !== null ? findByNumber(selectedId) : undefined;
  const currentPc = selectedPc !== null ? findLokSabhaByNumber(selectedPc) : undefined;
  const current: PanelItem | null = currentAc
    ? { kind: "assembly", constituency: currentAc }
    : currentPc
      ? { kind: "loksabha", seat: currentPc }
      : null;
  const currentKey = current ? (current.kind === "assembly" ? `ac${current.constituency.ac_no}` : `pc${current.seat.pc_no}`) : null;
  const isOpen = current !== null;

  // Keep showing the last one while the panel slides away
  const [lastShown, setLastShown] = useState<PanelItem | null>(null);
  const lastKey = lastShown ? (lastShown.kind === "assembly" ? `ac${lastShown.constituency.ac_no}` : `pc${lastShown.seat.pc_no}`) : null;
  if (current && currentKey !== lastKey) setLastShown(current);

  // ---- Tap to open ------------------------------------------------------------
  // The interactive map is a big download and a lot of work for a phone, so on
  // /explore it only starts when someone presses "Open the interactive map".
  // A constituency link (e.g. /explore/ron), or choosing one in the search,
  // opens it straight away, because then the person clearly wants the map.
  const [mapRequested, setMapRequested] = useState(selectedId !== null || selectedPc !== null);
  if ((selectedId !== null || selectedPc !== null) && !mapRequested) setMapRequested(true);
  const openedByButtonRef = useRef(false);

  // Start downloading the map code as soon as someone points at or focuses the
  // button, so it opens faster when they press it
  const warmUp = useCallback(() => {
    void import("maplibre-gl");
  }, []);

  // Change the selection by changing the address. This adds a step to the
  // browser history, so the Back button returns to the previous view.
  const goTo = useCallback(
    (acNo: number | null) => {
      const c = acNo === null ? undefined : findByNumber(acNo);
      router.push(localePath(locale, c ? constituencyPath(c) : "/explore"), { scroll: false });
    },
    [router, locale],
  );
  const goToPc = useCallback(
    (pcNo: number | null) => {
      const s = pcNo === null ? undefined : findLokSabhaByNumber(pcNo);
      router.push(localePath(locale, s ? lokSabhaPath(s) : LOK_SABHA_PATH), { scroll: false });
    },
    [router, locale],
  );

  // The view switch. Going to the Lok Sabha view while an assembly constituency
  // is open opens the Lok Sabha seat it belongs to. Keyboard focus stays on the
  // switch (the panel doesn't take it), so the arrow keys keep working there.
  const fromSwitchRef = useRef(false);
  const takeFocus = useCallback(() => {
    const fromSwitch = fromSwitchRef.current;
    fromSwitchRef.current = false;
    return !fromSwitch;
  }, []);
  const changeView = useCallback(
    (next: MapView) => {
      setMapRequested(true); // choosing a view means they want to see the map
      if (next === view) return;
      fromSwitchRef.current = true;
      if (next === "loksabha") goToPc(currentAc ? currentAc.pc_no : null);
      else goTo(null);
    },
    [view, currentAc, goTo, goToPc],
  );

  // The page's words, for the map's one-time setup (the language never changes
  // without a full page load, but a ref keeps the setup from re-running)
  const wordsRef = useRef({ locale, t });

  // The map's click handler is set up once, so it reads these through refs
  const goToRef = useRef(goTo);
  const goToPcRef = useRef(goToPc);
  const selectedRef = useRef(selectedId);
  const selectedPcRef = useRef(selectedPc);
  const viewRef = useRef(view);
  useEffect(() => {
    goToRef.current = goTo;
    goToPcRef.current = goToPc;
    selectedRef.current = selectedId;
    selectedPcRef.current = selectedPc;
    viewRef.current = view;
    resultsRef.current = results;
  });

  // Load the election results once the map is wanted (a small file, shared with
  // the details panel)
  useEffect(() => {
    if (!mapRequested) return;
    let current = true;
    loadSeatResults()
      .then((data) => current && setResults(data))
      .catch(() => {}); // the map still works; the panel shows its own message
    return () => {
      current = false;
    };
  }, [mapRequested]);

  // ---- Keyboard focus ---------------------------------------------------------
  // When the panel closes, focus goes back to where the person came from: the
  // search box if they used it, otherwise the map (never the top of the page).
  const searchRef = useRef<HTMLInputElement>(null);
  const cameFromSearchRef = useRef(false);

  const chooseFromSearch = useCallback(
    (acNo: number) => {
      cameFromSearchRef.current = true;
      fromSwitchRef.current = false;
      goTo(acNo);
    },
    [goTo],
  );

  const closePanel = useCallback(() => {
    if (view === "loksabha") goToPc(null);
    else goTo(null);
    const target = cameFromSearchRef.current ? searchRef.current : mapRef.current?.getCanvas();
    cameFromSearchRef.current = false;
    target?.focus({ preventScroll: true });
  }, [view, goTo, goToPc]);

  // ---- 1. Create the map once it's wanted -------------------------------------
  useEffect(() => {
    if (!mapRequested) return;
    let map: MapLibreMap | undefined;
    let cancelled = false;

    async function start() {
      // MapLibre only works in the browser, so it is loaded here, not on the server
      const maplibregl = await import("maplibre-gl");
      if (cancelled || !containerRef.current) return;

      // MapLibre's background helper script, served from our own site
      // (copied there by scripts/copy-maplibre-worker.mjs)
      maplibregl.setWorkerUrl(`/maplibre/maplibre-gl-worker.mjs?v=${maplibregl.getVersion()}`);

      map = new maplibregl.Map({
        container: containerRef.current,
        style: BASE_MAP_STYLE,
        bounds: KARNATAKA, // open the map fitted to Karnataka...
        fitBoundsOptions: { padding: FIT_PADDING }, // ...with a little space around it
        // Can't drag far away from Karnataka, or zoom out to the whole world
        transformConstrain: (centre, zoom) => {
          const [[west, south], [east, north]] = KARNATAKA;
          const clamp = (value: number, min: number, max: number) =>
            Math.min(max, Math.max(min, value));
          return {
            center: new maplibregl.LngLat(
              clamp(centre.lng, west - CENTRE_MARGIN, east + CENTRE_MARGIN),
              clamp(centre.lat, south - CENTRE_MARGIN, north + CENTRE_MARGIN),
            ),
            zoom: Math.max(zoom, MIN_ZOOM),
          };
        },
        dragRotate: false, // keep north at the top: simpler to use
        pitchWithRotate: false,
        touchPitch: false,
        attributionControl: { compact: true },
        // MapLibre's own button names (zoom, attribution) in the page's language
        locale: {
          "NavigationControl.ZoomIn": wordsRef.current.t.map.zoomIn,
          "NavigationControl.ZoomOut": wordsRef.current.t.map.zoomOut,
          "AttributionControl.ToggleAttribution": wordsRef.current.t.map.attributionToggle,
        },
      });
      mapRef.current = map;
      // What screen readers announce when the map itself gets keyboard focus
      map.getCanvas().setAttribute(
        "aria-label",
        wordsRef.current.t.map.canvasLabel,
      );
      map.touchZoomRotate.disableRotation(); // pinch zooms, but doesn't twist the map
      map.keyboard.disableRotation();

      // The "Reset view" button: a small custom control, styled like MapLibre's own
      const resetView: IControl = {
        onAdd(m) {
          const group = document.createElement("div");
          group.className = "maplibregl-ctrl maplibregl-ctrl-group";
          const button = document.createElement("button");
          button.type = "button";
          button.className = "reset-view-button";
          button.textContent = wordsRef.current.t.map.reset;
          button.title = wordsRef.current.t.map.resetTitle;
          button.addEventListener("click", () =>
            m.fitBounds(KARNATAKA, { padding: FIT_PADDING }),
          );
          group.appendChild(button);
          return group;
        },
        onRemove() {},
      };
      // All buttons go on the left, so the details panel on the right never covers them
      map.addControl(resetView, "top-left");
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-left");

      map.on("load", () => {
        if (!map) return;
        const m = map;

        if (cancelled) return;

        // Our data goes underneath the base map's place names, so towns stay readable
        const firstLabelLayer = m.getStyle().layers.find((layer) => layer.type === "symbol")?.id;

        m.addSource("assembly", {
          type: "geojson",
          // A web address, not the data itself: MapLibre's background helper (web
          // worker) downloads and reads the big file, so the page stays responsive.
          data: ASSEMBLY_DATA,
          promoteId: "ac_no", // use the constituency number as each shape's ID
          // (Our own fixed words around the links; nothing a visitor typed)
          attribution: `${wordsRef.current.t.map.attributionAc} <a href="https://github.com/datameet/maps">DataMeet</a> (<a href="https://creativecommons.org/licenses/by/2.5/in/">CC BY 2.5 IN</a>, ${wordsRef.current.t.map.attributionModified})`,
        });

        // Layer 2: the fill. Party colours, or a very light yellow (stronger when
        // hovered or selected) when colours are off
        m.addLayer(
          {
            id: "assembly-fill",
            type: "fill",
            source: "assembly",
            paint: {
              // Plain colours to start with; party colours are added by step 4 below
              "fill-color": mapPaint(null, false).fill,
              "fill-opacity": mapPaint(null, false).fillOpacity,
            },
          },
          firstLabelLayer,
        );

        // Layer 3: thin red outlines, a little thicker as you zoom in
        m.addLayer(
          {
            id: "assembly-outline",
            type: "line",
            source: "assembly",
            paint: {
              "line-color": RED,
              "line-width": ["interpolate", ["linear"], ["zoom"], 5, 0.5, 8, 1, 11, 2],
            },
          },
          firstLabelLayer,
        );

        // Layer 4: a thick red border, only visible when hovered or selected.
        // It sits on top of the thin outlines so neighbours don't cover it.
        m.addLayer(
          {
            id: "assembly-highlight",
            type: "line",
            source: "assembly",
            paint: {
              "line-color": RED,
              "line-width": ["interpolate", ["linear"], ["zoom"], 5, 2, 8, 3, 11, 4],
              "line-opacity": ["case", IS_HIGHLIGHTED, 1, 0],
            },
          },
          firstLabelLayer,
        );

        // Layer 5: constituency names, one point inside each constituency.
        // Only shown when zoomed in; names that would overlap are skipped automatically.
        m.addSource("assembly-names", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            // From the small constituency list, so the big file isn't needed here
            features: constituencies.map((c) => ({
              type: "Feature",
              geometry: { type: "Point", coordinates: c.label },
              // Always English: the map drawing library can't join Kannada letters
              // correctly (it would show ಹುಬ್ಬಳ್ಳಿ as ಹುಬ್‌ಬಳ್‌ಳಿ). Kannada names are in the
              // hover label, the panel and search instead.
              properties: { name: c.name },
            })),
          },
        });
        m.addLayer({
          id: "assembly-names",
          type: "symbol",
          source: "assembly-names",
          minzoom: NAMES_MIN_ZOOM,
          layout: {
            "text-field": ["get", "name"],
            "text-font": ["Noto Sans Bold"], // a font the base map already provides
            "text-size": ["interpolate", ["linear"], ["zoom"], NAMES_MIN_ZOOM, 11, 10, 13, 12, 15],
            "text-max-width": 8, // wrap long names onto two lines
            "text-padding": 4,
          },
          paint: {
            "text-color": DARK_RED,
            "text-halo-color": "#ffffff", // white outline so names read on any background
            "text-halo-width": 1.5,
          },
        });

        // Layers 6–9: the 28 Lok Sabha constituencies, the same way. Hidden until
        // the Lok Sabha view is chosen (step 5 below switches between the two).
        const hidden = { visibility: "none" as const };
        m.addSource("loksabha", {
          type: "geojson",
          data: LOK_SABHA_DATA,
          promoteId: "pc_no",
          attribution:
            `${wordsRef.current.t.map.attributionPc} <a href="https://github.com/datameet/maps">DataMeet</a> (<a href="https://creativecommons.org/licenses/by/2.5/in/">CC BY 2.5 IN</a>, ${wordsRef.current.t.map.attributionModified})`,
        });
        m.addLayer(
          {
            id: "loksabha-fill",
            type: "fill",
            source: "loksabha",
            layout: hidden,
            paint: { "fill-color": mapPaint(null, false).fill, "fill-opacity": mapPaint(null, false).fillOpacity },
          },
          firstLabelLayer,
        );
        m.addLayer(
          {
            id: "loksabha-outline",
            type: "line",
            source: "loksabha",
            layout: hidden,
            paint: { "line-color": RED, "line-width": ["interpolate", ["linear"], ["zoom"], 5, 1, 8, 1.5, 11, 2.5] },
          },
          firstLabelLayer,
        );
        m.addLayer(
          {
            id: "loksabha-highlight",
            type: "line",
            source: "loksabha",
            layout: hidden,
            paint: {
              "line-color": RED,
              "line-width": ["interpolate", ["linear"], ["zoom"], 5, 2.5, 8, 3.5, 11, 4.5],
              "line-opacity": ["case", IS_HIGHLIGHTED, 1, 0],
            },
          },
          firstLabelLayer,
        );
        m.addSource("loksabha-names", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: lokSabhaSeats.map((ls) => ({
              type: "Feature",
              geometry: { type: "Point", coordinates: ls.label },
              // Always English: the map drawing library can't join Kannada letters
              // correctly (it would show ಹುಬ್ಬಳ್ಳಿ as ಹುಬ್‌ಬಳ್‌ಳಿ). Kannada names are in the
              // hover label, the panel and search instead.
              properties: { name: ls.name },
            })),
          },
        });
        m.addLayer({
          id: "loksabha-names",
          type: "symbol",
          source: "loksabha-names",
          minzoom: LS_NAMES_MIN_ZOOM,
          layout: {
            ...hidden,
            "text-field": ["get", "name"],
            "text-font": ["Noto Sans Bold"],
            "text-size": ["interpolate", ["linear"], ["zoom"], LS_NAMES_MIN_ZOOM, 11, 9, 14],
            "text-max-width": 8,
            "text-padding": 4,
          },
          paint: { "text-color": DARK_RED, "text-halo-color": "#ffffff", "text-halo-width": 1.5 },
        });

        // ---- Hover (computers with a mouse) ---------------------------------
        // The little label box that follows the mouse. setText (not HTML) keeps names safe.
        const label = new maplibregl.Popup({
          closeButton: false,
          closeOnClick: false,
          className: "constituency-label",
          offset: 14,
          maxWidth: "280px",
        });
        let hoverId: number | null = null;
        const canHover = window.matchMedia("(hover: hover)").matches;

        m.on("mousemove", "assembly-fill", (event) => {
          const feature = event.features?.[0];
          if (!canHover || !feature) return;
          m.getCanvas().style.cursor = "pointer";
          const id = Number(feature.id);
          if (id !== hoverId) {
            if (hoverId !== null) m.setFeatureState({ source: "assembly", id: hoverId }, { hover: false });
            m.setFeatureState({ source: "assembly", id }, { hover: true });
            hoverId = id;
            const { name, ac_no, district } = feature.properties;
            // The party is always written in text, so colour is never the only clue
            const mla = resultsRef.current?.mla[ac_no];
            const known = findByNumber(Number(ac_no));
            const kannada = wordsRef.current.locale === "kn" && known;
            const shownName = kannada ? known.name_kn : name;
            const shownDistrict = kannada ? known.district_kn : district;
            label.setText(`${shownName} (${ac_no}) · ${shownDistrict}${mla ? ` · ${mla.party_short ?? mla.party}` : ""}`);
          }
          label.setLngLat(event.lngLat).addTo(m);
          label.getElement()?.setAttribute("aria-hidden", "true"); // mouse-only hint
        });

        m.on("mouseleave", "assembly-fill", () => {
          if (!canHover) return;
          m.getCanvas().style.cursor = "";
          if (hoverId !== null) m.setFeatureState({ source: "assembly", id: hoverId }, { hover: false });
          hoverId = null;
          label.remove();
        });

        let hoverPc: number | null = null;
        m.on("mousemove", "loksabha-fill", (event) => {
          const feature = event.features?.[0];
          if (!canHover || !feature) return;
          m.getCanvas().style.cursor = "pointer";
          const id = Number(feature.id);
          if (id !== hoverPc) {
            if (hoverPc !== null) m.setFeatureState({ source: "loksabha", id: hoverPc }, { hover: false });
            m.setFeatureState({ source: "loksabha", id }, { hover: true });
            hoverPc = id;
            const { name, pc_no } = feature.properties;
            // The party is always written in text, so colour is never the only clue
            const mp = resultsRef.current?.mp[pc_no];
            const seat = findLokSabhaByNumber(Number(pc_no));
            const shownName = seat ? placeName(seat, wordsRef.current.locale) : name;
            label.setText(`${format(wordsRef.current.t.map.hoverPc, { name: shownName, number: pc_no })}${mp ? ` · ${mp.party_short ?? mp.party}` : ""}`);
          }
          label.setLngLat(event.lngLat).addTo(m);
          label.getElement()?.setAttribute("aria-hidden", "true");
        });
        m.on("mouseleave", "loksabha-fill", () => {
          if (!canHover) return;
          m.getCanvas().style.cursor = "";
          if (hoverPc !== null) m.setFeatureState({ source: "loksabha", id: hoverPc }, { hover: false });
          hoverPc = null;
          label.remove();
        });

        // ---- Click or tap: select a constituency and open its panel ---------
        m.on("click", (event) => {
          const lokSabha = viewRef.current === "loksabha";
          const [feature] = m.queryRenderedFeatures(event.point, { layers: [lokSabha ? "loksabha-fill" : "assembly-fill"] });
          const selected = lokSabha ? selectedPcRef.current : selectedRef.current;
          const go = lokSabha ? goToPcRef.current : goToRef.current;
          if (feature) {
            label.remove(); // the panel shows the details now
            const id = Number(feature.id);
            cameFromSearchRef.current = false;
            fromSwitchRef.current = false;
            if (id !== selected) go(id); // e.g. go to /explore/ron or /explore/lok-sabha/mysore
          } else if (selected !== null) {
            go(null); // clicked outside Karnataka: close the panel
          }
        });

        setStatus("ready");
        // If they pressed the button, put keyboard focus on the map they asked for
        if (openedByButtonRef.current) m.getCanvas().focus({ preventScroll: true });
      });

      // If our data file can't be loaded, say so instead of showing an empty map
      map.on("error", (event) => {
        if ("sourceId" in event && event.sourceId === "assembly") setStatus("error");
      });
    }

    start().catch(() => !cancelled && setStatus("error")); // e.g. the browser has no WebGL

    return () => {
      cancelled = true;
      mapRef.current = null;
      map?.remove(); // tidy up when leaving the page
    };
  }, [mapRequested]);

  // ---- 2. When the selection changes: update the highlight and zoom --------
  // (one highlighted shape at a time, in either the assembly or Lok Sabha layer)
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.getSource("assembly") || !map.getSource("loksabha")) return;

    const key = selectedId !== null ? `ac${selectedId}` : selectedPc !== null ? `pc${selectedPc}` : null;
    const previous = highlightedRef.current;
    if (previous === key) return;
    if (previous !== null) {
      const source = previous.startsWith("ac") ? "assembly" : "loksabha";
      map.setFeatureState({ source, id: Number(previous.slice(2)) }, { selected: false });
    }
    highlightedRef.current = key;
    if (key === null) return;

    const source = key.startsWith("ac") ? "assembly" : "loksabha";
    map.setFeatureState({ source, id: Number(key.slice(2)) }, { selected: true });

    // Smoothly zoom to fit it, leaving room for the panel:
    // on the right on computers, at the bottom on phones.
    const c = selectedId !== null ? findByNumber(selectedId) : selectedPc !== null ? findLokSabhaByNumber(selectedPc) : undefined;
    if (!c) return;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const panelSize = wide
      ? (panelRef.current?.offsetWidth ?? 340) + 12
      : (panelRef.current?.offsetHeight ?? 0);
    const [west, south, east, north] = c.bbox;
    map.fitBounds([[west, south], [east, north]], {
      padding: wide
        ? { top: 40, bottom: 40, left: 80, right: panelSize + 40 }
        : { top: 50, left: 30, right: 30, bottom: panelSize + 20 },
      maxZoom: 11, // don't zoom in too far on tiny city constituencies
      duration: 900,
      essential: false, // skipped for people who ask their device for less motion
    });
  }, [selectedId, selectedPc, status]); // also runs once the map is ready, for links opened directly

  // ---- 4. Party colours: drawn when the results arrive, or the toggle changes ---
  useEffect(() => {
    const map = mapRef.current;
    if (status !== "ready" || !map || !map.getLayer("assembly-fill")) return;
    const paint = mapPaint(results?.mla ?? null, coloursOn, "ac_no");
    map.setPaintProperty("assembly-fill", "fill-color", paint.fill);
    map.setPaintProperty("assembly-fill", "fill-opacity", paint.fillOpacity);
    map.setPaintProperty("assembly-outline", "line-color", paint.outline);
    map.setPaintProperty("assembly-highlight", "line-color", paint.highlight);
    const lsPaint = mapPaint(results?.mp ?? null, coloursOn, "pc_no");
    map.setPaintProperty("loksabha-fill", "fill-color", lsPaint.fill);
    map.setPaintProperty("loksabha-fill", "fill-opacity", lsPaint.fillOpacity);
    map.setPaintProperty("loksabha-outline", "line-color", lsPaint.outline);
    map.setPaintProperty("loksabha-highlight", "line-color", lsPaint.highlight);
  }, [status, results, coloursOn]);

  // ---- 5. Assembly or Lok Sabha view: show one set of layers, hide the other ---
  useEffect(() => {
    const map = mapRef.current;
    if (status !== "ready" || !map || !map.getLayer("loksabha-fill")) return;
    const show = (ids: string[], visible: boolean) =>
      ids.forEach((id) => map.setLayoutProperty(id, "visibility", visible ? "visible" : "none"));
    show(["assembly-fill", "assembly-outline", "assembly-highlight", "assembly-names"], view === "assembly");
    show(["loksabha-fill", "loksabha-outline", "loksabha-highlight", "loksabha-names"], view === "loksabha");
  }, [status, view]);

  // ---- 3. The Escape key closes the panel ----------------------------------
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closePanel]);

  // Short messages for screen readers: which map is showing after the view
  // changes, or "Details for … closed." when the panel closes (in the same view)
  const [announcement, setAnnouncement] = useState("");
  const [previous, setPrevious] = useState({ view, isOpen });
  if (previous.view !== view || previous.isOpen !== isOpen) {
    if (previous.view !== view) {
      setAnnouncement(
        view === "loksabha"
          ? t.view.announceLokSabha
          : t.view.announceAssembly,
      );
    } else if (previous.isOpen && !isOpen && lastShown) {
      setAnnouncement(
        lastShown.kind === "assembly"
          ? format(t.map.closed, { name: placeName(lastShown.constituency, locale) })
          : format(t.map.closedPc, { name: placeName(lastShown.seat, locale) }),
      );
    }
    setPrevious({ view, isOpen });
  }

  return (
    <>
    <ConstituencySearch selectedId={selectedId} onChoose={chooseFromSearch} inputRef={searchRef} />
    <MapViewSwitch view={view} onChange={changeView} />
    {mapRequested && (
      <PartyLegend
        legend={results ? (view === "loksabha" ? results.legend_lok_sabha : results.legend) : null}
        seatWord={view === "loksabha" ? "MPs" : "MLAs"}
        coloursOn={coloursOn}
        onToggle={() => setColoursOn((on) => !on)}
      />
    )}
    <p role="status" className="sr-only">
      {announcement}
    </p>
    <div
      className="relative h-[75vh] min-h-[420px] w-full overflow-hidden bg-[#f2efe9]"
      role="region"
      aria-label={t.map.region}
    >
      <div ref={containerRef} className="h-full w-full" />

      {/* Before the map is opened: a picture of Karnataka and a big button */}
      {!mapRequested && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element -- a small SVG picture */}
          <img
            src="/images/karnataka-districts.svg"
            alt=""
            width={1000}
            height={1568}
            fetchPriority="high"
            className="pointer-events-none absolute inset-0 m-auto h-[85%] w-auto max-w-[90%] opacity-30"
          />
          <button
            type="button"
            onClick={() => {
              openedByButtonRef.current = true;
              setMapRequested(true);
            }}
            onPointerEnter={warmUp}
            onFocus={warmUp}
            className="relative inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-lg font-semibold text-white shadow-lg shadow-brand-red/25 transition-colors hover:bg-brand-red-dark focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
              <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />
            </svg>
            {t.map.open}
          </button>
          <p className="relative max-w-xs rounded-xl bg-cream/90 px-3 py-1.5 text-sm text-ink/80">
            {t.map.openHint}
          </p>
        </div>
      )}

      {mapRequested && status !== "ready" && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center">
          {/* A pulsing outline of Karnataka holds the place until the real map is drawn */}
          {status === "loading" && (
            // eslint-disable-next-line @next/next/no-img-element -- a small SVG picture
            <img
              src="/images/karnataka-districts.svg"
              alt=""
              width={1000}
              height={1568}
              className="absolute inset-0 m-auto h-[85%] w-auto max-w-[90%] animate-pulse opacity-20 grayscale motion-reduce:animate-none"
            />
          )}
          <p
            role="status"
            className="relative rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-ink/70 shadow-sm"
          >
            {status === "loading"
              ? t.map.loading
              : t.map.error}
          </p>
        </div>
      )}
      <ConstituencyPanel
        ref={panelRef}
        item={current ?? lastShown}
        open={isOpen}
        onClose={closePanel}
        coloursOn={coloursOn}
        takeFocus={takeFocus}
      />
    </div>
    </>
  );
}
