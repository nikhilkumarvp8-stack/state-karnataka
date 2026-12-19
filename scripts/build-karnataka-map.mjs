// Turns public/data/karnataka-districts.geojson (longitude/latitude) into
// map pictures in public/images/ (see the end of this file).
//
// Run it again only if the GeoJSON file changes:
//   npm run map:build

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const INPUT = "public/data/karnataka-districts.geojson";
const WIDTH = 1000; // width of the drawing in SVG units
const PADDING = 10;

const geo = JSON.parse(readFileSync(INPUT, "utf8"));

// Every ring of every district, as [longitude, latitude] pairs
const rings = (geometry) =>
  geometry.type === "Polygon" ? geometry.coordinates : geometry.coordinates.flat();

let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
for (const f of geo.features) {
  for (const ring of rings(f.geometry)) {
    for (const [lon, lat] of ring) {
      minLon = Math.min(minLon, lon); maxLon = Math.max(maxLon, lon);
      minLat = Math.min(minLat, lat); maxLat = Math.max(maxLat, lat);
    }
  }
}

// Simple projection: one degree of longitude is shorter than one degree of
// latitude away from the equator, so squeeze longitude by cos(middle latitude).
const squeeze = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
const scale = (WIDTH - 2 * PADDING) / ((maxLon - minLon) * squeeze);
const HEIGHT = Math.ceil((maxLat - minLat) * scale + 2 * PADDING);

const round = (n) => Math.round(n * 10) / 10;
const project = ([lon, lat]) => [
  round(PADDING + (lon - minLon) * squeeze * scale),
  round(PADDING + (maxLat - lat) * scale), // SVG's y grows downwards
];

// How wide is the district along the horizontal line at height y, around x?
// (Finds where the line crosses the district's edges on each side of x.)
function widthAt(projectedRings, x, y) {
  let left = -Infinity, right = Infinity;
  for (const ring of projectedRings) {
    for (let i = 0; i < ring.length - 1; i++) {
      const [x1, y1] = ring[i], [x2, y2] = ring[i + 1];
      if ((y1 > y) === (y2 > y)) continue; // this edge doesn't cross the line
      const cx = x1 + ((y - y1) / (y2 - y1)) * (x2 - x1);
      if (cx <= x) left = Math.max(left, cx);
      else right = Math.min(right, cx);
    }
  }
  return 2 * Math.min(x - left, right - x); // centred text needs room on both sides
}

const districts = geo.features
  .map((f) => {
    const p = f.properties;
    const projectedRings = rings(f.geometry).map((ring) => ring.map(project));
    const d = projectedRings
      .map((ring) => "M" + ring.map((pt) => pt.join(" ")).join("L") + "Z")
      .join("");
    const [x, y] = project([p.label_lon, p.label_lat]);
    // Bigger districts get bigger names (16 to 28 units)...
    const wanted = Math.min(28, Math.max(16, Math.sqrt(p.area_km2) / 4));
    // ...but never wider than the district itself. A Kannada letter is roughly
    // three-quarters of the font size wide per character (measured in the browser).
    const fits = (0.85 * widthAt(projectedRings, x, y)) / (p.name_kn.length * 0.75);
    const fontSize = round(Math.max(8, Math.min(wanted, fits)));
    return { en: p.name_en, kn: p.name_kn, d, x, y, fontSize };
  })
  .sort((a, b) => a.en.localeCompare(b.en));



// Also save a plain picture of the map (no names) for faded page backgrounds.
// As a separate file it's downloaded once and cached, instead of being built
// into every page's code.
const SVG_OUTPUT = "public/images/karnataka-districts.svg";
mkdirSync("public/images", { recursive: true });
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
<!-- Map data © OpenStreetMap contributors, ODbL 1.0 -->
<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${HEIGHT}"><stop offset="0" stop-color="#ffcd00"/><stop offset="1" stop-color="#c8102e"/></linearGradient></defs>
<g fill="url(#g)" stroke="#fff" stroke-width="1.5" stroke-linejoin="round">
${districts.map((d) => `<path d="${d.d}"/>`).join("\n")}
</g>
</svg>
`;
writeFileSync(SVG_OUTPUT, svg);
console.log(`Wrote ${SVG_OUTPUT} (${Math.round(svg.length / 1024)} KB)`);

// And the homepage map: the same picture plus the Kannada district names.
// An image file can't load web fonts, so a small copy of Noto Sans Kannada
// (only the letters these names use, see scripts/assets/README.md) is packed
// inside the image itself.
const LABELLED_OUTPUT = "public/images/karnataka-map-labelled.svg";
// Names that would be too small to read are left out. The three Bengaluru
// districts are so small on the map that their names come out about 3 pixels
// tall, and a readable name would spill far outside them.
const MIN_LABEL_SIZE = 10; // in map units; the other names are 12 to 28
const labelledDistricts = districts.filter((d) => d.fontSize >= MIN_LABEL_SIZE);
const hidden = districts.filter((d) => d.fontSize < MIN_LABEL_SIZE).map((d) => d.en);
if (hidden.length) console.log(`Names too small to read, left off the homepage map: ${hidden.join(", ")}`);
const font = readFileSync("scripts/assets/noto-sans-kannada-500-map-names.woff2").toString("base64");
const escapeXml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const labelled = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
<!-- Map data © OpenStreetMap contributors, ODbL 1.0.
     Font: Noto Sans Kannada (subset), Copyright 2022 The Noto Project Authors, SIL Open Font License 1.1 -->
<defs>
<style>@font-face{font-family:"Map Kannada";font-weight:500;src:url(data:font/woff2;base64,${font}) format("woff2")}</style>
<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${HEIGHT}"><stop offset="0" stop-color="#ffcd00"/><stop offset="1" stop-color="#c8102e"/></linearGradient>
</defs>
<g fill="url(#g)" stroke="#fff" stroke-width="1" stroke-linejoin="round">
${districts.map((d) => `<path d="${d.d}" vector-effect="non-scaling-stroke"/>`).join("\n")}
</g>
<g font-family="'Map Kannada', 'Noto Sans Kannada', sans-serif" font-weight="500" fill="#fff" stroke="rgba(110,10,25,0.35)" stroke-width="2.5" paint-order="stroke" text-anchor="middle" dominant-baseline="central">
${labelledDistricts.map((d) => `<text x="${d.x}" y="${d.y}" font-size="${d.fontSize}">${escapeXml(d.kn)}</text>`).join("\n")}
</g>
</svg>
`;
writeFileSync(LABELLED_OUTPUT, labelled);
console.log(`Wrote ${LABELLED_OUTPUT} (${Math.round(labelled.length / 1024)} KB, includes the ${Math.round(font.length / 1024)} KB font)`);
