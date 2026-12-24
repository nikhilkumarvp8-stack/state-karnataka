// Turns public/data/karnataka-districts.geojson (longitude/latitude) into
// map pictures in public/images/ (see the end of this file).
//
// Run it again only if the GeoJSON file changes:
//   npm run map:build

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

// Next.js comes with "fontkit", which knows how Kannada letters join. It's used
// here to turn the district names into shapes (see scripts/assets/README.md).
const fontkit = createRequire(import.meta.url)("next/dist/compiled/@next/font/dist/fontkit");
const openFont = fontkit.default ?? fontkit;
const kannadaFont = openFont(readFileSync("scripts/assets/noto-sans-kannada.woff2"));

// The joined letters of a text, and its width when drawn 1 unit tall
function shape(text) {
  const { glyphs, positions } = kannadaFont.layout(text);
  if (glyphs.some((g) => g.id === 0)) throw new Error(`The font is missing a letter in "${text}"`);
  return { glyphs, positions, width: positions.reduce((w, p) => w + p.xAdvance, 0) / kannadaFont.unitsPerEm };
}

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

// Where does the district start and end along the horizontal line at height y, around x?
// (Finds where the line crosses the district's edges on each side of x.)
function spanAt(projectedRings, x, y) {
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
  return [left, right];
}

const districts = geo.features
  .map((f) => {
    const p = f.properties;
    const projectedRings = rings(f.geometry).map((ring) => ring.map(project));
    const d = projectedRings
      .map((ring) => "M" + ring.map((pt) => pt.join(" ")).join("L") + "Z")
      .join("");
    const [labelX, y] = project([p.label_lon, p.label_lat]);
    // Bigger districts get bigger names (27 to 36 units)...
    const wanted = Math.min(36, Math.max(27, Math.sqrt(p.area_km2) / 3.2));
    // ...but no wider than the district itself. Two-word names go on two lines.
    const lines = p.name_kn.split(" ").map(shape);
    const textWidth = Math.max(...lines.map((line) => line.width));
    const lineHeights = lines.map((_, i) => y + (i - (lines.length - 1) / 2) * wanted * 1.2);
    const spans = lineHeights.map((lineY) => spanAt(projectedRings, labelX, lineY));
    const left = Math.max(...spans.map((span) => span[0]));
    const right = Math.min(...spans.map((span) => span[1]));
    const fits = (0.94 * (right - left)) / textWidth;
    const fontSize = round(Math.max(8, Math.min(wanted, fits)));
    // Moved sideways, only as far as needed, when the name would cross a border
    const half = (textWidth * fontSize) / 2 + 4;
    const x = right - left < 2 * half ? (left + right) / 2 : Math.min(right - half, Math.max(left + half, labelX));
    return { en: p.name_en, lines, d, x, y, fontSize };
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
// An image file can't load web fonts, so the names are drawn as shapes. Each
// letter's shape is stored once and reused wherever it appears.
const LABELLED_OUTPUT = "public/images/karnataka-map-labelled.svg";
// Names that would be too small to read are left out. On a laptop the map is
// drawn at a bit over a third of this size, so 20 units is about 8 pixels. The
// small districts around Bengaluru can't hold a readable name.
const MIN_LABEL_SIZE = 20;
const labelledDistricts = districts.filter((d) => d.fontSize >= MIN_LABEL_SIZE);
const hidden = districts.filter((d) => d.fontSize < MIN_LABEL_SIZE).map((d) => d.en);
if (hidden.length) console.log(`Names too small to read, left off the homepage map: ${hidden.join(", ")}`);
const letterShapes = new Map(); // letter number in the font -> its outline
const names = labelledDistricts.flatMap((d) =>
  d.lines.map((line, i) => {
    const size = d.fontSize / kannadaFont.unitsPerEm;
    let left = d.x - (line.width * d.fontSize) / 2; // centred on the label point
    // +0.3: from the middle of the letters down to the line they stand on
    const baseline = round(d.y + (i - (d.lines.length - 1) / 2) * d.fontSize * 1.2 + d.fontSize * 0.3);
    const letters = line.glyphs.map((glyph, n) => {
      const outline = glyph.path.toSVG().replace(/-?\d+\.\d+/g, (v) => String(Math.round(Number(v))));
      if (outline) letterShapes.set(glyph.id, outline);
      const { xAdvance, xOffset, yOffset } = line.positions[n];
      const at = `translate(${round(left + xOffset * size)} ${round(baseline - yOffset * size)}) scale(${size.toFixed(4)} -${size.toFixed(4)})`;
      left += xAdvance * size;
      return outline ? `<use href="#k${glyph.id}" transform="${at}"/>` : "";
    });
    return letters.join("");
  }),
);
const labelled = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
<!-- Map data © OpenStreetMap contributors, ODbL 1.0.
     Names drawn with Noto Sans Kannada, Copyright 2022 The Noto Project Authors, SIL Open Font License 1.1 -->
<defs>
${[...letterShapes].map(([id, d]) => `<path id="k${id}" d="${d}"/>`).join("")}
<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${HEIGHT}"><stop offset="0" stop-color="#ffcd00"/><stop offset="1" stop-color="#c8102e"/></linearGradient>
</defs>
<g fill="url(#g)" stroke="#fff" stroke-width="1" stroke-linejoin="round">
${districts.map((d) => `<path d="${d.d}" vector-effect="non-scaling-stroke"/>`).join("\n")}
</g>
<defs><g id="names">
${names.join("\n")}
</g></defs>
<!-- The names twice: a soft dark edge first, then white letters made a little bolder -->
<use href="#names" stroke="#6e0a19" stroke-opacity="0.4" stroke-width="130" stroke-linejoin="round"/>
<use href="#names" fill="#fff" stroke="#fff" stroke-width="38" stroke-linejoin="round"/>
</svg>
`;
writeFileSync(LABELLED_OUTPUT, labelled);
console.log(`Wrote ${LABELLED_OUTPUT} (${Math.round(labelled.length / 1024)} KB)`);
