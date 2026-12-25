# State Karnataka

**Find your MLA and MP — every Karnataka constituency, mapped.**
Democracy works better when you know who represents you.

🌐 **Live site:** https://state-karnataka.vercel.app

![The Explore page: Sira (assembly constituency 136) highlighted on the map, with its details panel showing Tumakuru district, the Chitradurga (SC) Lok Sabha seat and the General category](docs/images/explore-map-sira.png)

---

## Features

**Done**

- 🗺️ **Interactive map of all 224 assembly constituencies** (2008 delimitation): zoom, drag, pinch, and Reset view
- 👆 **Click or tap a constituency** to see its number, district, Lok Sabha seat and reserved category (General / SC / ST)
- 🗳️ **Your MLA and MP** in the panel: name, party, margin, runner-up and when they were elected (including by-elections), from the **Election Commission of India**, with the source link and date on every result
- 🏛️ **Assembly | Lok Sabha switch**: a second map of the **28 Lok Sabha constituencies**, coloured by each MP's party, with the MP's result and clickable lists of the assembly constituencies inside each seat; every seat has its own link, e.g. [`/explore/lok-sabha/bangalore-central`](https://state-karnataka.vercel.app/explore/lok-sabha/bangalore-central)
- 🎨 **Party colours** on the map for each seat's current MLA, with a legend of seats held (counted from the data), tested for colour blindness, and a **Colours off** switch
- 📮 **Search by PIN code**: type a 6-digit PIN to see its likely constituencies, from India Post's official directory (a PIN can cover more than one)
- 🔎 **Search** by name, number or district — e.g. `Ron`, `162`, `Mysuru` (ignores dots and spaces, so `kr pura` finds K.R.Pura)
- 🌐 **The whole site in Kannada and English**, with a language switch on every page
- ⚖️ **Compare** two constituencies, **Insights** charts counted from the data, and a **daily game**
- 🔗 **A shareable link for every constituency**, e.g. [`/explore/sira`](https://state-karnataka.vercel.app/explore/sira), with its own tab title and link-preview picture
- ⌨️ **Works with a keyboard and screen readers** (see [Accessibility](#accessibility))
- 📱 **Mobile-first design**: a side panel on computers, a bottom sheet on phones
- ⚡ **Fast pages**: the heavy map only loads when you open it (or follow a constituency link)
- 🖼️ **Link previews** on WhatsApp, LinkedIn and X (Open Graph)
- 📂 **Open data files** you can download: [districts](public/data/karnataka-districts.geojson), [assembly](public/data/karnataka-assembly.geojson) and [Lok Sabha](public/data/karnataka-loksabha.geojson) boundaries

**Roadmap — coming next**

- [ ] Check the boundaries against the official ECI delimitation maps

---

## Tech stack

| | |
|---|---|
| **Framework** | [Next.js](https://nextjs.org) 16 (App Router, Cache Components) |
| **Language** | [TypeScript](https://www.typescriptlang.org) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) 4 |
| **Map** | [MapLibre GL JS](https://maplibre.org) 6, with the [OpenFreeMap](https://openfreemap.org) base map (no API key) |
| **Hosting** | [Vercel](https://vercel.com) — every push to `main` goes live automatically |
| **Built with** | [Claude Code](https://claude.com/claude-code) |

---

## Data sources and licences

| Data | Source | Licence |
|---|---|---|
| Assembly constituency boundaries (224) | [DataMeet India community](https://github.com/datameet/maps) | [CC BY 2.5 India](https://creativecommons.org/licenses/by/2.5/in/) (modified) |
| Lok Sabha constituency boundaries (28) | Built from the DataMeet assembly data | [CC BY 2.5 India](https://creativecommons.org/licenses/by/2.5/in/) (modified) |
| District boundaries (31) | © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) |
| Base map tiles | [OpenFreeMap](https://openfreemap.org) © [OpenMapTiles](https://www.openmaptiles.org), data © OpenStreetMap contributors | [OpenFreeMap terms](https://openfreemap.org/tos/); map data ODbL |
| Election results: current MLAs (2023 and by-elections) and MPs (2024) | [Election Commission of India](https://www.eci.gov.in) | Official public results, credited and linked to the source; see [ECI's terms](https://www.eci.gov.in/terms-and-conditions) |
| PIN codes and post offices (Karnataka) | [India Post, All India Pincode Directory](https://www.data.gov.in/resource/all-india-pincode-directory-till-last-month) on data.gov.in | [Government Open Data License – India](https://www.data.gov.in/Godl) |
| Fonts | [Geist](https://github.com/vercel/geist-font), [Noto Sans Kannada](https://github.com/notofonts/kannada) | [SIL Open Font License 1.1](https://openfontlicense.org) |

Exactly how each data file was made — what was changed, and the checks it passed — is written down in [`public/data/README.md`](public/data/README.md).
Boundaries are simplified and **for illustration only**; they are not an official or legal map.

---

## Security and privacy

- 🔑 **No API keys or secrets.** The site needs none: the base map is free and keyless, and everything else is served from this site.
- 🚫 **No tracking.** No cookies, no analytics, no personal data collected. The only outside service is OpenFreeMap's map tiles, loaded on the Explore page once the map is opened; OpenFreeMap says it sets no cookies and keeps no IP addresses in its access logs. (Vercel, the host, keeps basic server logs like any web host.)
- ✅ **Input validation with an allow-list.** Constituency addresses are checked against the list of 224 known slugs; anything else is "not found". What a visitor typed is never shown back on the page, and names are always displayed as text, never as HTML — protecting against cross-site scripting (XSS).
- 🔍 **Secret checks before every push.** Before each upload, the changes are scanned for `.env` and key files and for words like "password" or "token"; GitHub's secret scanning and push protection are on too, and `.gitignore` blocks `.env` files.
- 🧪 **Data validation.** `npm run check:data` confirms 224 assembly and 28 Lok Sabha constituencies, numbered with no gaps or duplicates, each with a name, a district and a unique web-safe address — and it was tested against a deliberately broken file to prove it fails when it should.
- 🤖 **Automatic checks on GitHub.** Every push runs the data check, lint, build and type check; CodeQL scans the code for security mistakes; Dependabot suggests package updates weekly.
- 📣 **Found a security problem?** Please report it privately: see [SECURITY.md](SECURITY.md) (also in [security.txt](https://state-karnataka.vercel.app/.well-known/security.txt)).
- 📖 **The full picture**, with the threat model and the risks that remain: the [Security & Data](https://state-karnataka.vercel.app/security) page.

---

## Accessibility

- ⌨️ **Keyboard-only use:** Tab to *Find a constituency*, use ↓ ↑ (and Home / End) to browse, **Enter** to open, **Escape** to close
- 🗣️ **Screen readers:** the search follows the standard ARIA *combobox* pattern; result counts are announced ("3 constituencies found"); the details panel is named and described; the close button says which constituency it closes
- 🎯 **Focus management:** opening a constituency moves focus to its name; closing returns focus to where you came from
- 🎨 **Readable colours** that meet WCAG AA contrast, visible focus rings, and tap targets of at least 24 px
- 🌀 **Less motion:** zooms and slides are instant for people who turn on "reduce motion"
- 💯 Lighthouse Accessibility score: **100** on every page, on mobile and desktop

---

## Run it locally

You'll need [Node.js](https://nodejs.org) **20.9 or newer** (developed on 26.15) and [Git](https://git-scm.com).

```bash
git clone https://github.com/nikhilkumarvp8-stack/state-karnataka.git
cd state-karnataka
npm install
npm run dev
```

Then open **http://localhost:3000**.

| Command | What it does |
|---|---|
| `npm run dev` | Start the site for development, at http://localhost:3000 |
| `npm run build` | Build the production version (all 224 constituency pages and previews) |
| `npm start` | Run the production build locally |
| `npm run lint` | Check the code for common mistakes |
| `npm run check:data` | Check the constituency data files |
| `npm run map:build` | Redraw the map pictures after changing the district data |
| `npm run data:index` | Rebuild the list of constituency web addresses after changing the assembly data |

---

## Project structure

```
app/                    Pages: home, explore (+ one page per constituency), about
components/             The map, details panel, search, header, footer…
lib/                    Constituency list and helpers, fonts, share-image design
public/data/            The open boundary data (GeoJSON) and how it was made
public/images/          Map pictures used on the pages
scripts/                Data checks and the tools that build the data files and map pictures
LEARNING.md             What I learned building this, in plain words
```

---

## Learning notes

This project was built step by step as a learning project. Every step — from installing Node.js to maps, routing, security and accessibility — is explained in simple words in **[LEARNING.md](LEARNING.md)**.

---

## Disclaimer

An independent, non-partisan learning project. Not affiliated with the Election Commission of India, any political party, or State (state.com).

---

Built by **Nikhil Kumar** · [GitHub repository](https://github.com/nikhilkumarvp8-stack/state-karnataka)
