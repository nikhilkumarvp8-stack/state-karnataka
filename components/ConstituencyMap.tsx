"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import type {
  ExpressionSpecification,
  IControl,
  Map as MapLibreMap,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import ConstituencyPanel, { type Constituency } from "./ConstituencyPanel";
import ConstituencySearch from "./ConstituencySearch";
import PartyLegend from "./PartyLegend";
import { loadSeatResults, type SeatResultsData } from "./SeatResults";
import { NEUTRAL_COLOUR, partyColour } from "@/lib/party-colours";
import { constituencies, constituencyPath, findByNumber, findBySlug } from "@/lib/constituencies";

// Layer 1: the base map. A free, light-coloured map from OpenFreeMap.
// No API key, no cookies. Its credit ("OpenFreeMap © OpenMapTiles Data from
// OpenStreetMap") is added to the map automatically by MapLibre.
const BASE_MAP_STYLE = "https://tiles.openfreemap.org/styles/positron";

// Our own data, served from public/data
const ASSEMBLY_DATA = "/data/karnataka-assembly.geojson";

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
function mapPaint(results: SeatResultsData | null, coloursOn: boolean) {
  if (!coloursOn || !results) {
    return {
      fill: ["case", IS_HIGHLIGHTED, GOLD, LIGHT_YELLOW] as ExpressionSpecification,
      fillOpacity: ["case", IS_HIGHLIGHTED, 0.55, 0.5] as ExpressionSpecification,
      outline: RED,
      highlight: RED,
    };
  }
  // ["match", constituency number, [numbers of party A], colour A, ..., otherwise]
  const byParty = new Map<string, number[]>();
  for (const [acNo, mla] of Object.entries(results.mla)) {
    byParty.set(mla.party, [...(byParty.get(mla.party) ?? []), Number(acNo)]);
  }
  const match: unknown[] = ["match", ["to-number", ["get", "ac_no"]]];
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
  const highlightedRef = useRef<number | null>(null); // which one has "selected" on the map

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  // Election results (for party colours, the legend and the hover label), and
  // whether party colours are switched on
  const [results, setResults] = useState<SeatResultsData | null>(null);
  const [coloursOn, setColoursOn] = useState(true);
  const resultsRef = useRef<SeatResultsData | null>(null);

  // ---- What is selected right now comes from the web address ---------------
  // /explore      -> nothing selected
  // /explore/ron  -> Ron (67) selected, panel open
  // Unknown addresses (e.g. /explore/abcxyz) select nothing.
  const pathname = usePathname();
  const router = useRouter();
  const slug = pathname.startsWith("/explore/") ? pathname.slice("/explore/".length) : null;
  const selectedId = (slug && findBySlug(slug)?.ac_no) || null;
  const current: Constituency | null = selectedId !== null ? (findByNumber(selectedId) ?? null) : null;
  const isOpen = current !== null;

  // Keep showing the last constituency while the panel slides away
  const [lastShown, setLastShown] = useState<Constituency | null>(null);
  if (current && current !== lastShown) setLastShown(current);

  // ---- Tap to open ------------------------------------------------------------
  // The interactive map is a big download and a lot of work for a phone, so on
  // /explore it only starts when someone presses "Open the interactive map".
  // A constituency link (e.g. /explore/ron), or choosing one in the search,
  // opens it straight away, because then the person clearly wants the map.
  const [mapRequested, setMapRequested] = useState(selectedId !== null);
  if (selectedId !== null && !mapRequested) setMapRequested(true);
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
      router.push(c ? constituencyPath(c) : "/explore", { scroll: false });
    },
    [router],
  );

  // The map's click handler is set up once, so it reads these through refs
  const goToRef = useRef(goTo);
  const selectedRef = useRef(selectedId);
  useEffect(() => {
    goToRef.current = goTo;
    selectedRef.current = selectedId;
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
      goTo(acNo);
    },
    [goTo],
  );

  const closePanel = useCallback(() => {
    goTo(null);
    const target = cameFromSearchRef.current ? searchRef.current : mapRef.current?.getCanvas();
    cameFromSearchRef.current = false;
    target?.focus({ preventScroll: true });
  }, [goTo]);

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
      });
      mapRef.current = map;
      // What screen readers announce when the map itself gets keyboard focus
      map.getCanvas().setAttribute(
        "aria-label",
        "Map of Karnataka's assembly constituencies. Arrow keys move the map, plus and minus zoom. To choose a constituency with the keyboard, use the Find a constituency search above the map.",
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
          button.textContent = "Reset view";
          button.title = "Reset view: show all of Karnataka";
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
          attribution:
            'Constituencies: <a href="https://github.com/datameet/maps">DataMeet</a> (<a href="https://creativecommons.org/licenses/by/2.5/in/">CC BY 2.5 IN</a>, modified)',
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
            label.setText(`${name} (${ac_no}) · ${district}${mla ? ` · ${mla.party_short ?? mla.party}` : ""}`);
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

        // ---- Click or tap: select a constituency and open its panel ---------
        m.on("click", (event) => {
          const [feature] = m.queryRenderedFeatures(event.point, { layers: ["assembly-fill"] });
          if (feature) {
            label.remove(); // the panel shows the details now
            const id = Number(feature.id);
            cameFromSearchRef.current = false;
            if (id !== selectedRef.current) goToRef.current(id); // e.g. go to /explore/ron
          } else if (selectedRef.current !== null) {
            goToRef.current(null); // clicked outside Karnataka: back to /explore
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
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.getSource("assembly")) return;

    const previous = highlightedRef.current;
    if (previous === selectedId) return;
    if (previous !== null) map.setFeatureState({ source: "assembly", id: previous }, { selected: false });
    highlightedRef.current = selectedId;
    if (selectedId === null) return;

    map.setFeatureState({ source: "assembly", id: selectedId }, { selected: true });

    // Smoothly zoom to fit the constituency, leaving room for the panel:
    // on the right on computers, at the bottom on phones.
    const c = findByNumber(selectedId);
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
  }, [selectedId, status]); // also runs once the map is ready, for links opened directly

  // ---- 4. Party colours: drawn when the results arrive, or the toggle changes ---
  useEffect(() => {
    const map = mapRef.current;
    if (status !== "ready" || !map || !map.getLayer("assembly-fill")) return;
    const paint = mapPaint(results, coloursOn);
    map.setPaintProperty("assembly-fill", "fill-color", paint.fill);
    map.setPaintProperty("assembly-fill", "fill-opacity", paint.fillOpacity);
    map.setPaintProperty("assembly-outline", "line-color", paint.outline);
    map.setPaintProperty("assembly-highlight", "line-color", paint.highlight);
  }, [status, results, coloursOn]);

  // ---- 3. The Escape key closes the panel ----------------------------------
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closePanel]);

  // A short message for screen readers when the panel closes
  const announcement = !isOpen && lastShown ? `Details for ${lastShown.name} closed.` : "";

  return (
    <>
    <ConstituencySearch selectedId={selectedId} onChoose={chooseFromSearch} inputRef={searchRef} />
    {mapRequested && (
      <PartyLegend
        legend={results?.legend ?? null}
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
      aria-label="Constituency map"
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
            Open the interactive map
          </button>
          <p className="relative max-w-xs rounded-xl bg-cream/90 px-3 py-1.5 text-sm text-ink/80">
            Zoom, drag and tap any of the 224 constituencies. Or use the search above.
          </p>
        </div>
      )}

      {mapRequested && status !== "ready" && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center">
          <p
            role="status"
            className="rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-ink/70 shadow-sm"
          >
            {status === "loading"
              ? "Loading the map…"
              : "Sorry, the map could not be loaded. Please try again later."}
          </p>
        </div>
      )}
      <ConstituencyPanel
        ref={panelRef}
        constituency={current ?? lastShown}
        open={isOpen}
        onClose={closePanel}
        coloursOn={coloursOn}
      />
    </div>
    </>
  );
}
