"use client";

import { useEffect, useRef, useState } from "react";
import type {
  ExpressionSpecification,
  IControl,
  LngLat,
  MapGeoJSONFeature,
  Map as MapLibreMap,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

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

// True for the constituency under the mouse (or the one tapped on a phone).
// MapLibre calls this "feature state": a small note attached to one shape.
const IS_ACTIVE: ExpressionSpecification = ["boolean", ["feature-state", "active"], false];

export default function ConstituencyMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let map: MapLibreMap | undefined;
    let cancelled = false;

    async function start() {
      // Start downloading our data straight away, while MapLibre loads
      const dataRequest = fetch(ASSEMBLY_DATA).then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<GeoJSON.FeatureCollection>;
      });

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
      map.touchZoomRotate.disableRotation(); // pinch zooms, but doesn't twist the map
      map.keyboard.disableRotation();

      // The + and – buttons
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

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
      map.addControl(resetView, "top-left");

      map.on("load", async () => {
        if (!map) return;
        const m = map;

        let data: GeoJSON.FeatureCollection;
        try {
          data = await dataRequest;
        } catch {
          if (!cancelled) setStatus("error");
          return;
        }
        if (cancelled) return;

        // Our data goes underneath the base map's place names, so towns stay readable
        const firstLabelLayer = m.getStyle().layers.find((layer) => layer.type === "symbol")?.id;

        m.addSource("assembly", {
          type: "geojson",
          data,
          promoteId: "ac_no", // use the constituency number as each shape's ID
          attribution:
            'Constituencies: <a href="https://github.com/datameet/maps">DataMeet</a> (<a href="https://creativecommons.org/licenses/by/2.5/in/">CC BY 2.5 IN</a>, modified)',
        });

        // Layer 2: a very light yellow fill, stronger yellow for the active constituency
        m.addLayer(
          {
            id: "assembly-fill",
            type: "fill",
            source: "assembly",
            paint: {
              "fill-color": ["case", IS_ACTIVE, GOLD, LIGHT_YELLOW],
              "fill-opacity": ["case", IS_ACTIVE, 0.55, 0.5],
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

        // Layer 4: a thick red border, only visible around the active constituency.
        // It sits on top of the thin outlines so neighbours don't cover it.
        m.addLayer(
          {
            id: "assembly-highlight",
            type: "line",
            source: "assembly",
            paint: {
              "line-color": RED,
              "line-width": ["interpolate", ["linear"], ["zoom"], 5, 2, 8, 3, 11, 4],
              "line-opacity": ["case", IS_ACTIVE, 1, 0],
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
            features: data.features.map((feature) => ({
              type: "Feature",
              geometry: {
                type: "Point",
                coordinates: [feature.properties?.label_lon, feature.properties?.label_lat],
              },
              properties: { name: feature.properties?.name },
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

        // ---- Interaction ----------------------------------------------------
        // The little label box. setText (not HTML) keeps names safe to show.
        const label = new maplibregl.Popup({
          closeButton: false,
          closeOnClick: false,
          className: "constituency-label",
          offset: 14,
          maxWidth: "280px",
        });
        let activeId: number | null = null;

        // Highlight one constituency and show its label at a point
        function activate(feature: MapGeoJSONFeature, at: LngLat) {
          const id = Number(feature.id);
          if (id !== activeId) {
            if (activeId !== null) m.setFeatureState({ source: "assembly", id: activeId }, { active: false });
            m.setFeatureState({ source: "assembly", id }, { active: true });
            activeId = id;
            const { name, ac_no, district } = feature.properties;
            label.setText(`${name} (${ac_no}) · ${district}`);
          }
          label.setLngLat(at).addTo(m);
        }

        // Remove the highlight and the label
        function deactivate() {
          if (activeId !== null) m.setFeatureState({ source: "assembly", id: activeId }, { active: false });
          activeId = null;
          label.remove();
        }

        // Does this device have a mouse that can hover? (Phones and tablets usually don't.)
        const canHover = window.matchMedia("(hover: hover)").matches;

        // Mouse moves over a constituency: pointer cursor, highlight, label follows the mouse
        m.on("mousemove", "assembly-fill", (event) => {
          if (!canHover || !event.features?.length) return;
          m.getCanvas().style.cursor = "pointer";
          activate(event.features[0], event.lngLat);
        });

        // Mouse leaves all constituencies (e.g. into the sea): back to normal
        m.on("mouseleave", "assembly-fill", () => {
          if (!canHover) return;
          m.getCanvas().style.cursor = "";
          deactivate();
        });

        // Tap or click: highlight what was tapped, or clear if you tapped outside Karnataka
        m.on("click", (event) => {
          const [feature] = m.queryRenderedFeatures(event.point, { layers: ["assembly-fill"] });
          if (feature) activate(feature, event.lngLat);
          else deactivate();
        });

        setStatus("ready");
      });

      // If our data file can't be loaded, say so instead of showing an empty map
      map.on("error", (event) => {
        if ("sourceId" in event && event.sourceId === "assembly") setStatus("error");
      });
    }

    start().catch(() => !cancelled && setStatus("error")); // e.g. the browser has no WebGL

    return () => {
      cancelled = true;
      map?.remove(); // tidy up when leaving the page
    };
  }, []);

  return (
    <div className="relative h-[75vh] min-h-[420px] w-full overflow-hidden bg-[#f2efe9]">
      <div
        ref={containerRef}
        className="h-full w-full"
        role="region"
        aria-label="Interactive map of Karnataka's 224 assembly constituencies. Drag to move, scroll or pinch to zoom."
      />
      {status !== "ready" && (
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
    </div>
  );
}
