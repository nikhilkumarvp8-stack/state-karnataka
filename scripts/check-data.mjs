// Checks the constituency data files in public/data.
// Run it anytime with:   npm run check:data
//
// It prints a ✅ or ❌ for each check, the file sizes, and 10 random
// constituencies to spot-check. If any check fails, it ends with an error
// code, so it can also be used automatically later (for example before a push).

import { readFileSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";

// Other files can be checked by passing their paths:
//   node scripts/check-data.mjs <assembly file> <lok sabha file>
const ASSEMBLY = process.argv[2] ?? "public/data/karnataka-assembly.geojson";
const LOK_SABHA = process.argv[3] ?? "public/data/karnataka-loksabha.geojson";

let failures = 0;
function check(ok, message) {
  console.log(`${ok ? "✅" : "❌"} ${message}`);
  if (!ok) failures++;
}

function load(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8")).features ?? [];
  } catch (error) {
    check(false, `${path} could not be read: ${error.message}`);
    return [];
  }
}

// Are these numbers exactly 1, 2, 3 ... expected, each once?
function checkNumbers(label, numbers, expected) {
  const counts = new Map();
  for (const n of numbers) counts.set(n, (counts.get(n) ?? 0) + 1);
  const missing = [];
  for (let n = 1; n <= expected; n++) if (!counts.has(n)) missing.push(n);
  const duplicates = [...counts].filter(([, c]) => c > 1).map(([n]) => n);
  const outOfRange = [...counts.keys()].filter(
    (n) => !Number.isInteger(n) || n < 1 || n > expected,
  );

  check(numbers.length === expected, `${label}: ${numbers.length} constituencies (expected ${expected})`);
  check(missing.length === 0, `${label}: no missing numbers${missing.length ? ` — missing ${missing.join(", ")}` : ""}`);
  check(duplicates.length === 0, `${label}: no duplicate numbers${duplicates.length ? ` — duplicated ${duplicates.join(", ")}` : ""}`);
  check(outOfRange.length === 0, `${label}: all numbers between 1 and ${expected}${outOfRange.length ? ` — bad: ${outOfRange.join(", ")}` : ""}`);
}

const isFilled = (value) => typeof value === "string" && value.trim() !== "";

const assembly = load(ASSEMBLY).map((f) => f.properties ?? {});
const lokSabha = load(LOK_SABHA).map((f) => f.properties ?? {});

console.log("\nAssembly constituencies");
checkNumbers("Assembly", assembly.map((p) => p.ac_no), 224);
const noName = assembly.filter((p) => !isFilled(p.name)).map((p) => p.ac_no);
const noDistrict = assembly.filter((p) => !isFilled(p.district)).map((p) => p.ac_no);
check(noName.length === 0, `Every assembly constituency has a name${noName.length ? ` — missing for ${noName.join(", ")}` : ""}`);
check(noDistrict.length === 0, `Every assembly constituency has a district${noDistrict.length ? ` — missing for ${noDistrict.join(", ")}` : ""}`);

console.log("\nLok Sabha constituencies");
checkNumbers("Lok Sabha", lokSabha.map((p) => p.pc_no), 28);
const pcName = new Map(lokSabha.map((p) => [p.pc_no, p.name]));
const unknownSeat = assembly.filter((p) => !pcName.has(p.pc_no)).map((p) => p.ac_no);
check(unknownSeat.length === 0, `Every assembly constituency belongs to a Lok Sabha seat in the Lok Sabha file${unknownSeat.length ? ` — not for ${unknownSeat.join(", ")}` : ""}`);

console.log("\nWeb addresses (lib/constituencies.json)");
let index = [];
try {
  index = JSON.parse(readFileSync("lib/constituencies.json", "utf8"));
} catch (error) {
  check(false, `lib/constituencies.json could not be read: ${error.message}`);
}
const indexByNo = new Map(index.map((c) => [c.ac_no, c]));
const mismatched = assembly
  .filter((p) => indexByNo.get(p.ac_no)?.name !== p.name)
  .map((p) => p.ac_no);
const slugs = index.map((c) => c.slug);
check(index.length === assembly.length && mismatched.length === 0,
  `Every constituency has a web address${mismatched.length ? ` — missing or outdated for ${mismatched.join(", ")} (run npm run data:index)` : ""}`);
check(new Set(slugs).size === slugs.length, "No two constituencies share a web address");
check(slugs.every((s) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)), "Every web address uses only a–z, 0–9 and hyphens");

console.log("\nFile sizes (download size is what a phone actually fetches, compressed)");
for (const path of [ASSEMBLY, LOK_SABHA]) {
  try {
    const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;
    const size = statSync(path).size;
    const compressed = gzipSync(readFileSync(path)).length;
    console.log(`   ${path}: ${kb(size)} (about ${kb(compressed)} to download)`);
  } catch {
    console.log(`   ${path}: missing`);
  }
}

console.log("\n10 random assembly constituencies to spot-check");
// Shuffle a copy fairly (Fisher–Yates), take the first 10, then sort them by number
const shuffled = [...assembly];
for (let i = shuffled.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
}
const sample = shuffled.slice(0, 10).sort((a, b) => a.ac_no - b.ac_no);
console.table(
  sample.map((p) => ({
    No: p.ac_no,
    Name: p.name + (p.reserved ? ` (${p.reserved})` : ""),
    District: p.district,
    "Lok Sabha seat": `${p.pc_no} ${pcName.get(p.pc_no) ?? "?"}`,
  })),
);

if (failures) {
  console.log(`\n❌ ${failures} check(s) failed.`);
  process.exit(1);
}
console.log("\n✅ All checks passed.");
