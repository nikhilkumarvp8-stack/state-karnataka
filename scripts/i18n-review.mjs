// Makes docs/i18n/review-en-kn.md: every piece of site text, English next to
// Kannada, for a person to read and check. It also checks the two word lists
// match: the same IDs, and the same {blanks} in each sentence.
//
// Run: npm run i18n:review

import { writeFileSync } from "node:fs";
import en from "../lib/i18n/dictionaries/en.ts";
import kn from "../lib/i18n/dictionaries/kn.ts";
import securityEn from "../lib/i18n/dictionaries/security-en.ts";
import securityKn from "../lib/i18n/dictionaries/security-kn.ts";

// { a: { b: "x" } } -> [["a.b", "x"]]
function flatten(value, prefix = "") {
  if (typeof value === "string") return [[prefix, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => flatten(v, `${prefix}.${i + 1}`));
  return Object.entries(value).flatMap(([k, v]) => flatten(v, prefix ? `${prefix}.${k}` : k));
}

const enRows = new Map(flatten({ ...en, security: securityEn }));
const knRows = new Map(flatten({ ...kn, security: securityKn }));
const problems = [];

for (const id of enRows.keys()) if (!knRows.has(id)) problems.push(`Missing in Kannada: ${id}`);
for (const id of knRows.keys()) if (!enRows.has(id)) problems.push(`Only in Kannada: ${id}`);

// The blanks like {name} must be the same in both, or a value would go missing
const blanks = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
for (const [id, english] of enRows) {
  const kannada = knRows.get(id);
  if (kannada !== undefined && blanks(english) !== blanks(kannada)) {
    problems.push(`Different blanks in ${id}: English {${blanks(english)}}, Kannada {${blanks(kannada)}}`);
  }
}

// For a table cell: "\" first, so the ones added for "|" aren't doubled
const cell = (text) =>
  text === "" ? "*(empty)*" : text.replace(/\\/g, "\\\\").replace(/\|/g, "\\|").replace(/\n/g, " ");

const sections = new Map();
for (const [id, english] of enRows) {
  const section = id.split(".")[0];
  if (!sections.has(section)) sections.set(section, []);
  sections.get(section).push(`| \`${id}\` | ${cell(english)} | ${cell(knRows.get(id) ?? "")} |`);
}

const lines = [
  "# English and Kannada, side by side",
  "",
  "Every piece of text on the site, in both languages. Made by `npm run i18n:review`",
  "from the word lists in `lib/i18n/dictionaries`, so it always matches the site.",
  "",
  "How to read it:",
  "",
  "- `{name}` and similar are blanks the site fills in (a name, a number, a link).",
  "- `**words**` are shown in bold.",
  "- Names from official data (constituencies, people, parties, post offices) stay in",
  "  English, as the Election Commission and India Post write them.",
  "- *(empty)* means that part is left out in this language (for word order).",
  "- Not in this list: the preview pictures shown when a link is shared stay in English,",
  "  because the tool that draws them can't join Kannada letters correctly yet.",
  "",
  `${enRows.size} pieces of text.`,
  "",
];
for (const [section, rows] of sections) {
  lines.push(`## ${section}`, "", "| ID | English | ಕನ್ನಡ |", "| --- | --- | --- |", ...rows, "");
}
writeFileSync(new URL("../docs/i18n/review-en-kn.md", import.meta.url), lines.join("\n"));

if (problems.length) {
  console.error(problems.map((p) => `❌ ${p}`).join("\n"));
  process.exit(1);
}
console.log(`✅ ${enRows.size} pieces of text; both languages match. Wrote docs/i18n/review-en-kn.md`);
