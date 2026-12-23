# Text to translate into Kannada (for review)

Every piece of text a visitor can see or hear on the site, in English, grouped by where it
appears. Each line has an ID (like `nav.home`): the English and Kannada versions will be
stored under the same ID. `{n}`, `{name}` and so on are filled in by the site (numbers,
names, dates), so they stay as they are in both languages.

Nothing is translated yet. Please mark anything that should change, or should not be
translated.

---

## 1. Every page: header, menu, language switch, footer

| ID | English |
|---|---|
| `nav.label` | Main (screen readers: name of the menu) |
| `nav.home` | Home |
| `nav.explore` | Explore |
| `nav.about` | About |
| `lang.switch.label` | Language (screen readers: name of the switch) |
| `lang.en` | English |
| `lang.kn` | ಕನ್ನಡ |
| `footer.builtBy` | Built by {name} |
| `footer.copyright` | © {year} State Karnataka |
| `footer.districts` | District boundaries: © OpenStreetMap contributors, ODbL 1.0 |
| `footer.constituencies` | Assembly and Lok Sabha constituency boundaries: DataMeet India community, CC BY 2.5 India (modified) |
| `footer.baseMap` | Base map: OpenFreeMap © OpenMapTiles, data from OpenStreetMap |
| `footer.pincodes` | PIN codes: India Post, All India Pincode Directory (data.gov.in), Government Open Data License – India |
| `footer.allSources` | All data sources and licences |

## 2. Tab titles, search-engine descriptions and link previews

| ID | English |
|---|---|
| `meta.siteTitle` | {page} · State Karnataka |
| `meta.siteDescription` | Find your MLA and MP — every Karnataka constituency, mapped. |
| `meta.tagline` | Democracy works better when you know who represents you. |
| `meta.explore.title` | Explore |
| `meta.explore.description` | An interactive map of all 224 Karnataka assembly constituencies. Click or tap one to see its details. |
| `meta.lokSabha.title` | Lok Sabha seats |
| `meta.lokSabha.description` | An interactive map of Karnataka's 28 Lok Sabha constituencies, coloured by each MP's party. Click or tap one to see its MP and the assembly constituencies inside it. |
| `meta.about.title` | About |
| `meta.about.description` | Why State Karnataka exists, the principles it follows, where its data comes from and who built it. |
| `meta.ac.title` | {name} ({number}) |
| `meta.ac.shareTitle` | {name} ({number}) · {district} |
| `meta.ac.description` | {name} assembly constituency ({number}) in {district} district, part of the {lokSabha} Lok Sabha constituency, on the Karnataka constituency map. |
| `meta.pc.title` | {name} Lok Sabha ({number}) |
| `meta.pc.description` | {name} Lok Sabha constituency ({number}) in Karnataka: its MP and the {count} assembly constituencies inside it, on the Karnataka constituency map. |
| `meta.notFound.ac` | Constituency not found |
| `meta.notFound.pc` | Lok Sabha constituency not found |
| `share.footer` | Find your MLA and MP · state-karnataka.vercel.app |
| `share.ac.eyebrow` | Assembly constituency {number} |
| `share.ac.subtitle` | {district} district · {lokSabha} Lok Sabha seat |
| `share.pc.eyebrow` | Lok Sabha constituency {number} |
| `share.pc.subtitle` | Karnataka · {count} assembly constituencies |
| `share.alt.site` | State Karnataka — Democracy works better when you know who represents you. |
| `share.alt.ac` | A Karnataka assembly constituency on State Karnataka |
| `share.alt.pc` | A Karnataka Lok Sabha constituency on State Karnataka |

## 3. Home page

| ID | English |
|---|---|
| `home.heading` | Namma **Karnataka** |
| `home.tagline` | Democracy works better when you know who represents you. |
| `home.kannadaLine` | ನಮ್ಮ ಕ್ಷೇತ್ರ, ನಮ್ಮ ಪ್ರತಿನಿಧಿ (already Kannada) |
| `home.intro` | Find your MLA and MP — every Karnataka constituency, mapped. |
| `home.cta` | Explore the map |
| `home.mapAlt` | Map of Karnataka's 31 districts, with most of their names in Kannada |
| `why.heading` | Why this exists |
| `why.area.title` | Find your area |
| `why.area.text` | All 224 assembly constituencies and 28 Lok Sabha seats on one interactive map. |
| `why.reps.title` | Know your representatives |
| `why.reps.text` | See your MLA and MP, their party, and how close the election was. |
| `why.facts.title` | Trust the facts |
| `why.facts.text` | Official Election Commission data, with the source and date on every result. No opinions, no party bias. |

## 4. Explore page: heading, help text, view switch, legend

| ID | English |
|---|---|
| `explore.heading` | Explore |
| `explore.subheading` | Karnataka's 224 assembly and 28 Lok Sabha constituencies |
| `explore.help` | Press **Open the interactive map**, then click or tap a constituency, or search for it above the map, to see its details. Using a keyboard? Tab to the search, use the arrow keys and Enter to open a constituency, and Escape to close it. Use the **Assembly \| Lok Sabha** switch to change maps (arrow keys move between the two). Share any constituency's link from the address bar. Zoom in to see all the names, and press **Reset view** to see the whole state again. Boundaries are simplified and for illustration only. |
| `view.label` | Map view (screen readers) |
| `view.assembly` | Assembly (224 MLAs) |
| `view.lokSabha` | Lok Sabha (28 MPs) |
| `view.announce.assembly` | Showing the assembly map: 224 constituencies, coloured by each MLA's party. |
| `view.announce.lokSabha` | Showing the Lok Sabha map: 28 constituencies, coloured by each MP's party. |
| `legend.heading` | Seats held now · {total} MLAs / {total} MPs |
| `legend.coloursOff` | Colours off |
| `legend.coloursOn` | Colours on |
| `legend.toggleHint` | (party colours on the map and in the details) (screen readers) |
| `legend.loading` | Loading party seats… |
| `legend.seat` / `legend.seats` | {n} seat / {n} seats (screen readers) |
| `legend.note` | Colours show the current representative's party. Source: Election Commission of India. |

## 5. Explore page: the map

| ID | English |
|---|---|
| `map.region` | Constituency map (screen readers) |
| `map.open` | Open the interactive map |
| `map.openHint` | Zoom, drag and tap any of the 224 constituencies. Or use the search above. |
| `map.loading` | Loading the map… |
| `map.error` | Sorry, the map could not be loaded. Please try again later. |
| `map.canvasLabel` | Map of Karnataka's assembly constituencies. Arrow keys move the map, plus and minus zoom. To choose a constituency with the keyboard, use the Find a constituency search above the map. (screen readers) |
| `map.reset` | Reset view |
| `map.resetTitle` | Reset view: show all of Karnataka |
| `map.zoomIn` / `map.zoomOut` | Zoom in / Zoom out (MapLibre's own buttons) |
| `map.hover.ac` | {name} ({number}) · {district} · {party} |
| `map.hover.pc` | {name} Lok Sabha ({number}) · {party} |
| `map.closed` | Details for {name} closed. (screen readers) |
| `map.attribution.ac` | Constituencies: DataMeet (CC BY 2.5 IN, modified) |
| `map.attribution.pc` | Lok Sabha seats: built from DataMeet (CC BY 2.5 IN, modified) |

## 6. Search box (including PIN codes)

| ID | English |
|---|---|
| `search.label` | Find a constituency |
| `search.placeholder` | Name, number, district or PIN code, e.g. Ron, 162, 560001 |
| `search.hint` | Type a constituency name, number or district, or a 6-digit PIN code. Or press the down arrow to browse all 224 constituencies. Press Enter to open one. (screen readers) |
| `search.listLabel` | Matching constituencies (screen readers) |
| `search.currentlyOpen` | (currently open) (screen readers) |
| `search.found` | {n} constituency found / {n} constituencies found (screen readers) |
| `search.noneFound` | No constituencies found (screen readers) |
| `search.noMatch` | No constituency matches that search. |
| `pin.box` | PIN code search (screen readers) |
| `pin.keepTyping` | PIN codes have 6 digits. Keep typing… |
| `pin.tooLong` | That's too many digits. A PIN code has exactly 6, for example 560001. |
| `pin.mixed` | A PIN code is 6 digits only, for example 560001. To search by name, type letters only. |
| `pin.loadError` | The PIN code list could not be loaded. Please check your connection and try again. |
| `pin.loading` | Looking up the PIN code… |
| `pin.notKarnataka` | PIN {pin} isn't in India Post's list of Karnataka post offices. Karnataka PIN codes run from {first} to {last}. Please check the number. |
| `pin.noLocation` | PIN {pin} is in {district}, but none of its {n} post offices have a reliable location, so we can't tell its constituency. (and "1 post office has" for one) |
| `pin.one` | PIN {pin} is most likely in {name} ({number}). It's open on the map. |
| `pin.several` | PIN {pin} covers parts of these constituencies: |
| `pin.severalCount` | {n} constituencies, listed below the search box. (screen readers) |
| `pin.mla` | MLA: {name} ({party}) |
| `pin.offices` | {n} of {total} post offices |
| `pin.eciNote` | PIN codes don't follow constituency borders exactly. To confirm your constituency, use the Election Commission's **official voter search**. |
| `pin.eciLinkHint` | (electoralsearch.eci.gov.in, opens in a new tab) (screen readers) |
| `pin.credit` | PIN data: India Post, All India Pincode Directory on data.gov.in (updated {date}), under the Government Open Data License – India. Searches stay in your browser and aren't saved. |
| `common.newTab` | (opens in a new tab) (screen readers) |

## 7. Details panel (assembly and Lok Sabha)

| ID | English |
|---|---|
| `panel.acEyebrow` | Assembly constituency {number} |
| `panel.pcEyebrow` | Lok Sabha constituency {number} |
| `panel.close` | Close details for {name} (screen readers) |
| `panel.closeTitle` | Close (Esc) |
| `panel.hint` | Constituency details. Press Escape or the close button to go back to the map. (screen readers) |
| `panel.district` | District |
| `panel.lokSabha` | Lok Sabha constituency |
| `panel.reserved` | Reserved category |
| `panel.general` | General |
| `panel.sc` | SC (Scheduled Castes) |
| `panel.st` | ST (Scheduled Tribes) |
| `panel.acCount` | Assembly constituencies |
| `panel.acListHeading` | Assembly constituencies in {name} |
| `results.yourMla` | Your MLA |
| `results.yourMp` | Your MP |
| `results.mpPlace` | Lok Sabha {number}. {name} |
| `results.elected` | Elected {month} {year} |
| `results.byElection` | Won by-election, {month} {year} |
| `results.margin` | Margin: {n} votes |
| `results.runnerUp` | Runner-up: {name} ({party}) |
| `results.source` | Source: Election Commission of India |
| `results.archived` | (archived page) |
| `results.excel` | (Excel file) |
| `results.dataAsOf` | Data as of {date} |
| `results.checked` | Checked: {month} {year} |
| `results.loading` | Loading election results… |
| `results.error` | The election results could not be loaded. Please check your connection and reload the page. |
| `results.mistake` | Spotted a mistake? **Report an error** |
| `results.reportHint` | (on GitHub, opens in a new tab) (screen readers) |
| `months` | January … December (12 month names) |

## 8. "Coming soon" progress box (Explore page)

| ID | English |
|---|---|
| `progress.badge` | Coming soon |
| `progress.intro` | The maps, party colours, MLA and MP details and PIN code search are here! Kannada is being built. Check back soon! (will change once Kannada is live) |
| `progress.heading` | Progress · {done} of {total} done |
| `progress.barLabel` | Build progress (screen readers) |
| `progress.done` / `progress.inProgress` | (done) / (in progress) (screen readers) |
| `progress.website` | Website set up and live |
| `progress.districts` | Karnataka district map |
| `progress.boundaries` | Constituency boundaries |
| `progress.data` | MLA and MP data (Election Commission of India) |
| `progress.colours` | Party colours on the map |
| `progress.lokSabha` | Lok Sabha map |
| `progress.pin` | Search by PIN code |
| `progress.kannada` | Kannada and English |

## 9. Not-found pages

| ID | English |
|---|---|
| `notFound.ac.heading` | Constituency not found |
| `notFound.ac.text` | That link doesn't match any of Karnataka's 224 assembly constituencies. It may have a typo, or the link may be out of date. You can pick a constituency on the map below. |
| `notFound.ac.back` | Back to the full map |
| `notFound.pc.heading` | Lok Sabha constituency not found |
| `notFound.pc.text` | That link doesn't match any of Karnataka's 28 Lok Sabha constituencies. It may have a typo, or the link may be out of date. You can pick a seat on the map below. |
| `notFound.pc.back` | Back to the Lok Sabha map |

## 10. About page

| ID | English |
|---|---|
| `about.heading` | About **State Karnataka** |
| `about.why.heading` | Why I built this |
| `about.why.lead` | Democracy works better when people know who represents them. |
| `about.why.text` | This site makes it easy for anyone in Karnataka to find their constituency, MLA and MP in one place, in English and Kannada. |
| `about.principles.heading` | Our principles |
| `about.principles.nonPartisan` | Non-partisan — Every party is treated the same. |
| `about.principles.verified` | Verified data — Official sources, with dates. |
| `about.principles.privacy` | Privacy first — No tracking, no personal data collected. |
| `about.sources.heading` | Data sources |
| `about.sources.intro` | Everything on this site comes from open data. Here is where each piece comes from, and the licence that lets us use it. |
| `about.sources.labels` | Source: / Licence: / What we changed: / Credit: |
| `about.source.districts` | District boundaries — Karnataka's 31 districts — changes: "Simplified the shapes and checked the Kannada names by hand." |
| `about.source.ac` | Assembly constituency boundaries — All 224 constituencies, 2008 delimitation — changes: "Kept only Karnataka, simplified the shapes, tidied names and added current districts." |
| `about.source.pc` | Lok Sabha constituency boundaries — All 28 constituencies, 2008 delimitation — source: "Built from DataMeet's assembly constituency data" — changes: "Joined the 8 assembly constituencies that make up each Lok Sabha seat." |
| `about.source.baseMap` | Base map — Roads, towns and coastline behind the Explore map — licence: "Free to use, no key or cookies; map data under the ODbL" — changes: "Nothing. Map tiles load from OpenFreeMap's servers, which say they keep no IP addresses in their access logs." |
| `about.source.pin` | PIN codes and post offices — Karnataka's post offices and their PIN codes, for the PIN code search. Searches happen in your browser and are never sent, saved or tracked. — changes: "Kept only Karnataka's post offices, exactly as India Post lists them. Matched each office's location to a constituency, using it only if it lies in (or within 10 km of) the district India Post gives for that office; nothing is guessed." |
| `about.source.results` | Election results — Current MLAs (2023 election and later by-elections) and MPs (2024 election) — licence: "Official public results, credited to ECI and linked to its source; see ECI's terms" — changes: "Copied only names, parties, votes and margins, and checked them against a second ECI source. Every result shows its source and date." |
| `about.boundariesNote` | Boundaries are simplified and for illustration only. They are not an official or legal map. You can **download our data files** and read exactly how they were made. |
| `about.who.heading` | Who built this |
| `about.who.text` | Built by **Nikhil Kumar**, an MSc Cyber Security student at the University of Surrey, using Next.js and Claude Code, with security designed in from the start. |
| `about.who.code` | View the code on GitHub |
| `about.disclaimer.heading` | Disclaimer |
| `about.disclaimer.text` | An independent, non-partisan learning project. Not affiliated with the Election Commission of India, any political party, or State (state.com). |

## 11. "Report an error" form text (pre-filled GitHub issue)

| ID | English |
|---|---|
| `report.title` | Data error: {number} {name} |
| `report.question` | What is wrong, and what should it say? Please include a link to an official source if you can. |
| `report.lines` | Assembly constituency: … / Lok Sabha constituency: … / MLA shown: … / MP shown: … |

---

## Proposed to stay in English (please confirm)

| What | Why |
|---|---|
| **Names from official data**: constituencies, candidates (MLAs, MPs, runners-up), parties | They come from ECI's English files. I have no official Kannada source for them, and translating or transliterating names from memory could get them wrong. An official Kannada list could be added later. |
| **Short party codes** (INC, BJP, JD(S), IND) | ECI's own codes. |
| **Post office names** and India Post's district spellings | Copied exactly from India Post. |
| **Exact titles of datasets and licences** (e.g. "All India Pincode Directory", "Government Open Data License – India", "ODbL 1.0", "CC BY 2.5 India") | Legal names; the GODL credit statement must be shown as the licence sets it out. The explanation around them would be in Kannada. |
| **The credit statement** for India Post (About page) | Required wording. |
| **Map labels** (towns and roads on the base map, constituency names on the map) | They come from the map tiles and the boundary data. |
| **"State Karnataka"** name and logo | You asked earlier for the name to stay the same everywhere. |
| **Person and product names**: Nikhil Kumar, GitHub, Next.js, Claude Code, OpenStreetMap, OpenFreeMap, DataMeet, data.gov.in | Proper names. |
| **Numbers** (224, 560001, vote counts) | Written with 0–9, as commonly used in Karnataka. |

## Can be shown in Kannada from our own data (no translating needed)

| What | From |
|---|---|
| **District names** (e.g. ಬೆಳಗಾವಿ) | Our district map already has hand-checked Kannada names (`name_kn`) for all 31 districts. |
