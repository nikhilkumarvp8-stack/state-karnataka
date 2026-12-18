"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as MapLibreMap } from "maplibre-gl";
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

const RED = "#c8102e";
const LIGHT_YELLOW = "#fff3c4";

export default function ConstituencyMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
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
        fitBoundsOptions: { padding: 24 }, // ...with a little space around it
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

      map.on("load", () => {
        if (!map) return;

        // Our data goes underneath the base map's place names, so towns stay readable
        const firstLabelLayer = map.getStyle().layers.find((layer) => layer.type === "symbol")?.id;

        map.addSource("assembly", {
          type: "geojson",
          data: ASSEMBLY_DATA,
          attribution:
            'Constituencies: <a href="https://github.com/datameet/maps">DataMeet</a> (<a href="https://creativecommons.org/licenses/by/2.5/in/">CC BY 2.5 IN</a>, modified)',
        });

        // Layer 2: a very light yellow fill inside each constituency
        map.addLayer(
          {
            id: "assembly-fill",
            type: "fill",
            source: "assembly",
            paint: { "fill-color": LIGHT_YELLOW, "fill-opacity": 0.5 },
          },
          firstLabelLayer,
        );

        // Layer 3: thin red outlines, a little thicker as you zoom in
        map.addLayer(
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
