"use client";

import { useEffect, useMemo, useState } from "react";

// The fields we use from public/data/karnataka-assembly.geojson
type Constituency = {
  type: "Feature";
  geometry:
    | { type: "Polygon"; coordinates: number[][][] }
    | { type: "MultiPolygon"; coordinates: number[][][][] };
  properties: { ac_no: number; name: string; district: string; pc_name: string };
};

const DATA_URL = "/data/karnataka-assembly.geojson";
const WIDTH = 1000;
const PADDING = 10;

const ringsOf = (geometry: Constituency["geometry"]) =>
  geometry.type === "Polygon" ? geometry.coordinates : geometry.coordinates.flat();

// Turns longitude/latitude into SVG drawing instructions. Same simple
// projection as the homepage map: longitude is squeezed by cos(latitude).
function toSvgPaths(features: Constituency[]) {
  let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
  for (const f of features) {
    for (const ring of ringsOf(f.geometry)) {
      for (const [lon, lat] of ring) {
        minLon = Math.min(minLon, lon); maxLon = Math.max(maxLon, lon);
        minLat = Math.min(minLat, lat); maxLat = Math.max(maxLat, lat);
      }
    }
  }
  const squeeze = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
  const scale = (WIDTH - 2 * PADDING) / ((maxLon - minLon) * squeeze);
  const height = Math.ceil((maxLat - minLat) * scale + 2 * PADDING);
  const point = ([lon, lat]: number[]) =>
    `${(PADDING + (lon - minLon) * squeeze * scale).toFixed(1)} ${(PADDING + (maxLat - lat) * scale).toFixed(1)}`;

  const paths = features.map((f) => ({
    ...f.properties,
    d: ringsOf(f.geometry).map((ring) => "M" + ring.map(point).join("L") + "Z").join(""),
  }));
  return { paths, height };
}

export default function ConstituencyPreview() {
  const [features, setFeatures] = useState<Constituency[] | null>(null);
  const [failed, setFailed] = useState(false);

  // Download the data file in the visitor's browser (about 107 KB compressed)
  useEffect(() => {
    let cancelled = false;
    fetch(DATA_URL)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => !cancelled && setFeatures(data.features))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  const map = useMemo(() => (features ? toSvgPaths(features) : null), [features]);

  return (
    <figure>
      <div className="flex aspect-[1000/1560] max-h-[80vh] w-full items-center justify-center">
        {map ? (
          <svg
            viewBox={`0 0 ${WIDTH} ${map.height}`}
            className="h-full w-auto max-w-full"
            role="img"
            aria-label={`Map of Karnataka's ${map.paths.length} assembly constituencies`}
          >
            <g fill="#fff3c4" stroke="#c8102e" strokeWidth={0.6} strokeLinejoin="round">
              {map.paths.map((c) => (
                <path
                  key={c.ac_no}
                  d={c.d}
                  vectorEffect="non-scaling-stroke"
                  className="transition-colors hover:fill-brand-gold"
                >
                  {/* Shown as a tooltip when you hover over a constituency */}
                  <title>{`${c.ac_no}. ${c.name} — ${c.district} district, ${c.pc_name} Lok Sabha seat`}</title>
                </path>
              ))}
            </g>
          </svg>
        ) : (
          <p className="text-ink/60" role="status">
            {failed ? "The constituency map could not be loaded." : "Loading the constituency map…"}
          </p>
        )}
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-ink/60">
        {map ? (
          <>
            <span className="font-semibold text-ink">
              Showing {map.paths.length} of 224 assembly constituencies
            </span>{" "}
            (2008 delimitation). Hover over a constituency to see its name.
          </>
        ) : (
          "224 assembly constituencies (2008 delimitation)."
        )}{" "}
        Boundaries:{" "}
        <a
          href="https://github.com/datameet/maps"
          className="underline decoration-ink/30 underline-offset-2 hover:text-ink"
        >
          DataMeet India community
        </a>
        ,{" "}
        <a
          href="https://creativecommons.org/licenses/by/2.5/in/"
          className="underline decoration-ink/30 underline-offset-2 hover:text-ink"
        >
          CC BY 2.5 India
        </a>{" "}
        (modified). Simplified and for illustration only.
      </figcaption>
    </figure>
  );
}
