// MapLibre draws maps with the help of a "web worker": a separate script that does
// the heavy work in the background. The browser has to download that script from
// our own website, so this copies it from node_modules into public/maplibre/.
//
// It runs automatically before "npm run dev" and "npm run build" (see package.json),
// so the copy always matches the installed MapLibre version.

import { copyFileSync, mkdirSync } from "node:fs";

const FROM = "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs";
const TO_DIR = "public/maplibre";

mkdirSync(TO_DIR, { recursive: true });
copyFileSync(FROM, `${TO_DIR}/maplibre-gl-worker.mjs`);
console.log(`Copied MapLibre worker to ${TO_DIR}/`);
