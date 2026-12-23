// Builds public/data/karnataka-post-offices.json from India Post's official PIN
// code directory (data/sources/indiapost; see manifest.json there).
//
// Run with: npm run data:pincodes
//
// - Keeps Karnataka's post offices: rows whose state name is KARNATAKA.
// - Copies PIN, office name, office type, delivery, district and location exactly
//   as India Post wrote them. A missing location ("NA") stays empty; nothing is
//   guessed or filled in.
// - Places each office that has a location inside our assembly constituency and
//   district shapes, to find its likely constituency.
// - The 10 km rule: an office's location is only used to pick a constituency if it
//   lies inside the district India Post names for it, or within 10 km of that
//   district. Further away, the location is probably wrong (India Post's data has
//   some, e.g. offices hundreds of km from their own district), so it is not used.
//   Such offices are still listed under their PIN code, with their district.
//   Locations are never "corrected" by guessing.
// - Stops without writing if the source file has changed or looks wrong.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const SOURCE_DIR = "data/sources/indiapost";
const ASSEMBLY = "public/data/karnataka-assembly.geojson";
const DISTRICTS = "public/data/karnataka-districts.geojson";
const NEAR_KM = 10; // the 10 km rule (see above)
const OUTPUT = "public/data/karnataka-post-offices.json";
const REPORT = "data/pincodes-report.json"; // details of everything flagged, for checking by hand
// A small lookup for the site's search box: PIN code -> its post offices, each
// with its district and likely assembly constituency (or 0 if not placed)
const INDEX = "lib/pincode-index.json";

const manifest = JSON.parse(readFileSync(`${SOURCE_DIR}/manifest.json`, "utf8"));
const entry = manifest.files[0];
const buf = readFileSync(`${SOURCE_DIR}/${entry.file}`);
if (createHash("sha256").update(buf).digest("hex") !== entry.sha256) {
  throw new Error(`${entry.file} has changed since it was recorded in manifest.json`);
}

// ---- Read the CSV (values may be in quotes and contain commas) ---------------
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      field = "";
    } else field += ch;
  }
  if (field || row.length) rows.push([...row, field]);
  return rows;
}

const rows = parseCsv(buf.toString("utf8"));
const header = rows.shift();
if (header.join(",") !== entry.columns.join(",")) throw new Error(`unexpected columns: ${header.join(",")}`);
if (rows.length !== entry.rows) throw new Error(`expected ${entry.rows} rows, found ${rows.length}`);
const col = Object.fromEntries(header.map((h, i) => [h, i]));
const badWidth = rows.filter((r) => r.length !== header.length).length;
if (badWidth) throw new Error(`${badWidth} rows do not have ${header.length} columns`);

// ---- Shapes: which constituency / district contains a point ------------------
// Ray casting: count how many shape edges a line to the east crosses; odd = inside.
function ringContains(ring, x, y) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function polygonsOf(geometry) {
  return geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
}
function prepare(features, key) {
  return features.map((f) => {
    const polys = polygonsOf(f.geometry);
    let w = Infinity, s = Infinity, e = -Infinity, n = -Infinity;
    for (const poly of polys) for (const [x, y] of poly[0]) {
      w = Math.min(w, x); e = Math.max(e, x); s = Math.min(s, y); n = Math.max(n, y);
    }
    return { value: key(f.properties), polys, box: [w, s, e, n] };
  });
}
function locate(shapes, x, y) {
  for (const sh of shapes) {
    const [w, s, e, n] = sh.box;
    if (x < w || x > e || y < s || y > n) continue;
    // inside the outer ring and not inside any hole
    for (const [outer, ...holes] of sh.polys) {
      if (ringContains(outer, x, y) && !holes.some((h) => ringContains(h, x, y))) return sh.value;
    }
  }
  return null;
}
const assemblyShapes = prepare(JSON.parse(readFileSync(ASSEMBLY, "utf8")).features, (p) => ({ ac_no: p.ac_no, pc_no: p.pc_no }));
const districtFeatures = JSON.parse(readFileSync(DISTRICTS, "utf8")).features;
const districtShapes = prepare(districtFeatures, (p) => p.name_en);

// ---- Matching India Post's district names to our map's -----------------------
// India Post writes e.g. "BAGALKOT", "DAVANGERE"; our map (OpenStreetMap) says
// "Bagalkote", "Davanagere". Names match if they are the same apart from capitals,
// spaces and up to 2 letters. Two districts were renamed; our map's notes
// (public/data/README.md) record the old names:
const RENAMED = { BENGALURURURAL: "BENGALURUNORTH", RAMANAGARA: "BENGALURUSOUTH" };
const letters = (s) => String(s).toUpperCase().replace(/[^A-Z]/g, "");
function editDistance(a, b) {
  const d = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = t;
    }
  }
  return d[b.length];
}
const mapDistrictFor = new Map(); // India Post name -> our map's district feature
function matchDistrict(indiaPostName) {
  if (mapDistrictFor.has(indiaPostName)) return mapDistrictFor.get(indiaPostName);
  const want = RENAMED[letters(indiaPostName)] ?? letters(indiaPostName);
  // An exact match wins. Otherwise the single closest name within 2 letters
  // (so "Bengaluru North" can never be taken for "Bengaluru South").
  const exact = districtFeatures.filter((f) => letters(f.properties.name_en) === want);
  let matches = exact;
  if (matches.length === 0) {
    const scored = districtFeatures.map((f) => [f, editDistance(letters(f.properties.name_en), want)]).filter(([, d]) => d <= 2);
    const best = Math.min(...scored.map(([, d]) => d));
    matches = scored.filter(([, d]) => d === best).map(([f]) => f);
  }
  if (matches.length > 1) throw new Error(`India Post district "${indiaPostName}" matches more than one map district`);
  mapDistrictFor.set(indiaPostName, matches[0] ?? null);
  return matches[0] ?? null;
}

// Distance in km from a point to the nearest edge of a district's shape
function kmToShape(feature, x, y) {
  const km = (x1, y1, x2, y2) => Math.hypot((x1 - x2) * 111.32 * Math.cos((y1 * Math.PI) / 180), (y1 - y2) * 110.57);
  let best = Infinity;
  for (const poly of polygonsOf(feature.geometry)) for (const ring of poly) for (let i = 1; i < ring.length; i++) {
    const [ax, ay] = ring[i - 1];
    const [bx, by] = ring[i];
    const dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    best = Math.min(best, km(x, y, ax + t * dx, ay + t * dy));
  }
  return best;
}

// ---- Karnataka's post offices --------------------------------------------------
const STATE = "KARNATAKA";
const problems = [];
const karnatakaCircleOtherState = rows
  .filter((r) => /karnataka/i.test(r[col.circlename]) && r[col.statename] !== STATE)
  .map((r) => ({ office: r[col.officename], pincode: r[col.pincode], state: r[col.statename], district: r[col.district] }));
const otherCircle = rows.filter((r) => r[col.statename] === STATE && !/karnataka/i.test(r[col.circlename])).length;
if (otherCircle) problems.push(`${otherCircle} Karnataka offices are not in the Karnataka postal circle`);

const number = (s) => (/^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null);
const offices = [];
const outside = [];
for (const r of rows.filter((x) => x[col.statename] === STATE)) {
  const pincode = r[col.pincode];
  if (!/^\d{6}$/.test(pincode)) problems.push(`office "${r[col.officename]}" has PIN "${pincode}"`);
  const lat = number(r[col.latitude]);
  const lon = number(r[col.longitude]);
  const hasLocation = lat !== null && lon !== null && !(lat === 0 && lon === 0);
  const seatAtLocation = hasLocation ? locate(assemblyShapes, lon, lat) : null;
  const mapDistrict = hasLocation ? locate(districtShapes, lon, lat) : null;
  if (hasLocation && !seatAtLocation) outside.push({ office: r[col.officename], pincode, district: r[col.district], lat, lon });

  // The 10 km rule
  let locationCheck; // why the location was, or wasn't, used
  let kmFromDistrict = null;
  const ownDistrict = matchDistrict(r[col.district]);
  if (!hasLocation) locationCheck = "no location";
  else if (!seatAtLocation) locationCheck = "outside Karnataka";
  else if (!ownDistrict) locationCheck = "district not on map";
  else if (ownDistrict.properties.name_en === mapDistrict) locationCheck = "in its district";
  else {
    kmFromDistrict = Math.round(kmToShape(ownDistrict, lon, lat) * 10) / 10;
    locationCheck = kmFromDistrict <= NEAR_KM ? "near its district" : "far from its district";
  }
  const used = locationCheck === "in its district" || locationCheck === "near its district";
  const seat = used ? seatAtLocation : null;
  offices.push({
    pincode,
    office: r[col.officename],
    type: r[col.officetype], // BO branch office, PO post office (sub office), HO head office
    delivery: r[col.delivery] === "Delivery",
    district: r[col.district], // as India Post writes it
    lat: hasLocation ? lat : null,
    lon: hasLocation ? lon : null,
    ac_no: seat?.ac_no ?? null, // likely assembly constituency (from the location), or null
    pc_no: seat?.pc_no ?? null,
    map_district: mapDistrict, // the district on our map at that location
    location_check: locationCheck, // "in its district", "near its district" (within 10 km), "far from its district", "outside Karnataka", "no location" or "district not on map"
    km_from_district: kmFromDistrict, // only when the location is outside India Post's district
  });
}
if (offices.length === 0) problems.push("no Karnataka offices found");

if (problems.length) {
  console.error(`Stopped: ${problems.length} problem(s), nothing written.\n- ${problems.join("\n- ")}`);
  process.exit(1);
}

offices.sort((a, b) => a.pincode.localeCompare(b.pincode) || a.office.localeCompare(b.office));

// ---- Report -------------------------------------------------------------------
const withLocation = offices.filter((o) => o.lat !== null);
const checks = {};
for (const o of offices) checks[o.location_check] = (checks[o.location_check] ?? 0) + 1;
const notOnMap = [...mapDistrictFor].filter(([, f]) => !f).map(([n]) => n);
const placed = offices.filter((o) => o.ac_no !== null);
const pins = [...new Set(offices.map((o) => o.pincode))];
const acsPerPin = new Map();
for (const o of placed) acsPerPin.set(o.pincode, new Set([...(acsPerPin.get(o.pincode) ?? []), o.ac_no]));
const pinsNotPlaced = pins.filter((p) => !acsPerPin.has(p));
const spread = {};
for (const p of pins) {
  const n = acsPerPin.get(p)?.size ?? 0;
  spread[n] = (spread[n] ?? 0) + 1;
}
// India Post's district names vs our map's names at each office's location
const districtPairs = {};
for (const o of placed) {
  const key = `${o.district} → ${o.map_district}`;
  districtPairs[key] = (districtPairs[key] ?? 0) + 1;
}

writeFileSync(
  OUTPUT,
  JSON.stringify(
    {
      title: "Karnataka post offices and PIN codes, with their likely constituencies",
      source: manifest.source,
      source_url: manifest.dataset_page,
      data_as_of: manifest.updated_on,
      licence: manifest.licence,
      licence_url: manifest.licence_url,
      attribution: manifest.attribution,
      note: "Office details are exactly as India Post publishes them. ac_no / pc_no are the assembly and Lok Sabha constituencies whose (simplified) boundaries contain the office's location, so they are likely, not certain; null where the office has no location or it falls outside the boundaries. A PIN code can cover more than one constituency.",
      generated_by: "scripts/build-pincodes.mjs",
      offices,
    },
    null,
    0,
  ) + "\n",
);
writeFileSync(
  REPORT,
  JSON.stringify(
    {
      rule: `A location is used only if it is inside India Post's district for the office, or within ${NEAR_KM} km of it.`,
      location_checks: checks,
      locations_not_used_far_from_district: offices.filter((o) => o.location_check === "far from its district").map((o) => ({ pincode: o.pincode, office: o.office, district: o.district, at: o.map_district, km: o.km_from_district, lat: o.lat, lon: o.lon })),
      karnataka_circle_offices_with_other_state: karnatakaCircleOtherState,
      located_outside_karnataka_shapes: outside,
      india_post_districts_not_on_map: notOnMap,
      pins_with_no_placed_office: pinsNotPlaced,
      district_name_pairs: districtPairs,
    },
    null,
    2,
  ) + "\n",
);

// The search box's lookup: { "560001": [["Office name", "DISTRICT", ac_no or 0], ...], ... }
const index = {};
for (const o of offices) (index[o.pincode] ??= []).push([o.office, o.district, o.ac_no ?? 0]);
writeFileSync(
  INDEX,
  JSON.stringify({
    data_as_of: manifest.updated_on, // "Updated On" date of India Post's directory on data.gov.in
    source_url: manifest.dataset_page,
    licence_url: manifest.licence_url,
    attribution: manifest.attribution,
    // India Post's district names -> our map's English and Kannada names (matched above)
    district_names: Object.fromEntries(
      [...mapDistrictFor].filter(([, f]) => f).map(([name, f]) => [name, { en: f.properties.name_en, kn: f.properties.name_kn }]),
    ),
    pins: index,
  }) + "\n",
);

console.log(`Wrote ${OUTPUT}: ${offices.length} Karnataka post offices, ${pins.length} PIN codes.`);
console.log(`Wrote ${INDEX} (for the search box).`);
console.log(`  With a location: ${withLocation.length} (${((withLocation.length / offices.length) * 100).toFixed(1)}%); without: ${offices.length - withLocation.length}`);
console.log(`  Location checks: ${JSON.stringify(checks)}`);
console.log(`  Placed in a constituency (10 km rule): ${placed.length}; not placed: ${offices.length - placed.length}`);
if (notOnMap.length) console.log(`  India Post districts with no match on our map: ${notOnMap.join(", ")}`);
console.log(`  PIN codes by number of likely constituencies: ${JSON.stringify(spread)} (0 = no office could be placed)`);
console.log(`  Karnataka-circle offices whose state is not KARNATAKA (not included): ${karnatakaCircleOtherState.length}`);
console.log(`Details for checking by hand: ${REPORT}`);
