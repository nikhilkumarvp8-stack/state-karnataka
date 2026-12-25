# State Karnataka

**Find your MLA and MP: every Karnataka constituency, mapped, in English and Kannada.**

🌐 **Live site: https://state-karnataka.vercel.app** · [ಕನ್ನಡ](https://state-karnataka.vercel.app/kn)

[![Checks](https://github.com/nikhilkumarvp8-stack/state-karnataka/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/nikhilkumarvp8-stack/state-karnataka/actions/workflows/checks.yml)
[![CodeQL](https://github.com/nikhilkumarvp8-stack/state-karnataka/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/nikhilkumarvp8-stack/state-karnataka/actions/workflows/codeql.yml)

![The homepage: "Namma Karnataka. Democracy works better when you know who represents you", beside a map of Karnataka's districts with their names in Kannada](docs/images/home.png)

## What it is, and why

Karnataka has **224 assembly constituencies**, each with an MLA, and **28 Lok Sabha constituencies**, each with an MP. State Karnataka puts them all on one map, so you can find yours by name, district or PIN code and see who represents you.

**Democracy works better when you know who represents you.** So this site aims to be:

- **Clear:** simple words, on any phone or computer, in two languages
- **Checkable:** every election result shows its date and links to its Election Commission of India source
- **Neutral:** it doesn't rank politicians or parties, or ask who you support
- **Private:** no accounts and no tracking

| The map, with a constituency open | The Insights page in Kannada |
|---|---|
| ![The Explore map coloured by party, with Sira (assembly constituency 136) outlined and a panel showing its district, Lok Sabha seat, category and MLA, with the source link](docs/images/explore-map-sira.png) | ![The Insights page in Kannada, with bar charts of the assembly and Lok Sabha seats held now by each party](docs/images/insights-kannada.png) |

---

## Features

**Find your representatives**

- 🗺️ **Interactive map** of all 224 assembly constituencies, with a switch to the **28 Lok Sabha constituencies**
- 🗳️ **Your MLA and MP:** name, party, winning margin, runner-up and when they were elected, including by-elections
- 🔎 **Search** by name, number or district, such as `Ron`, `162` or `Mysuru`
- 📮 **Search by PIN code**, using India Post's directory. A PIN can cover more than one constituency, so it shows the likely ones
- 🎨 **Party colours** with a legend of the seats held now, and a **Colours off** switch
- 🔗 **A link for every constituency**, such as [`/explore/sira`](https://state-karnataka.vercel.app/explore/sira) or [`/explore/lok-sabha/bangalore-central`](https://state-karnataka.vercel.app/explore/lok-sabha/bangalore-central), with its own preview picture when shared

**Understand the results**

- 📊 **[Insights](https://state-karnataka.vercel.app/insights):** charts of seats and winning margins, all counted from the data files
- ⚖️ **[Compare](https://state-karnataka.vercel.app/compare):** two constituencies side by side
- 🎲 **[Over or Under](https://state-karnataka.vercel.app/play):** a daily game with 5 questions, the same for everyone

**For everyone**

- 🌐 **The whole site in English and Kannada**
- 📱 **Designed for phones first**, and for keyboards and screen readers (see [Accessibility](#accessibility))
- 📂 **Open boundary files** to download: [districts](public/data/karnataka-districts.geojson), [assembly](public/data/karnataka-assembly.geojson) and [Lok Sabha](public/data/karnataka-loksabha.geojson)

**Still to do**

- [ ] Have the Kannada text and place names reviewed by a Kannada speaker. The Kannada constituency names are not official, so the official English name is shown next to them
- [ ] Check the boundaries against the Election Commission's official delimitation maps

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

**The code** has no open-source licence yet, so please ask before reusing it. The data files keep the licences listed above.

---

## Security

The **[Security & Data](https://state-karnataka.vercel.app/security)** page explains all of this in plain language, including the [threat model](https://state-karnataka.vercel.app/security#threats) (what could go wrong, and what is done about it) and the [risks that remain](https://state-karnataka.vercel.app/security#risks).

| Control | What it does |
|---|---|
| **Security headers** | Graded **A** by [securityheaders.com](https://securityheaders.com/?q=https%3A%2F%2Fstate-karnataka.vercel.app&followRedirects=on) and **B+** by the stricter Mozilla HTTP Observatory (December 2026) |
| **Content Security Policy (CSP)** | Tells browsers to refuse scripts from any other website. Small scripts inside our own pages are still allowed, because Next.js needs them; that is why the grades aren't higher |
| **Known values only** | Constituency addresses are checked against the list of real ones; anything else is "not found" |
| **No secrets** | The site needs no keys or passwords. GitHub's secret scanning and push protection are on too |
| **CodeQL** | Scans the code for security mistakes when it changes, and every week |
| **Dependabot** | Warns about security holes in the packages used, and suggests updates every week |
| **Automatic checks (CI)** | Data, code style, build and types are checked on every push |
| **Protected `main` branch** | Changes to the live version need a pull request and passing checks |
| **Two-factor authentication (2FA)** | On the GitHub and Vercel accounts, and on the inbox that receives reports |
| **[security.txt](https://state-karnataka.vercel.app/.well-known/security.txt)** | The standard file that tells security researchers how to get in touch |

**Found a security problem?** Please report it privately: see [SECURITY.md](SECURITY.md).

---

## Privacy

- **No accounts, cookies, analytics or tracking.**
- **Searches stay with you.** Names and PIN codes you type are looked up inside your browser and never sent to us.
- **Two things are saved, only in your browser:** your language choice, and your answers in the daily game.
- **The map background comes from [OpenFreeMap](https://openfreemap.org)**, which your browser contacts only once the map is opened.
- **Vercel, which hosts the site, receives your IP address and the page you ask for**, like any web host. OpenFreeMap receives the same kind of request for the map background.

---

## Accessibility

- **Keyboard:** everything works without a mouse, with a "Skip to content" link and a visible outline around whatever is selected. In the search, use ↓ ↑ to browse, **Enter** to open and **Escape** to close
- **Screen readers:** search results are announced, and opening a constituency moves you to its name
- **Colour:** text is easy to read against its background (WCAG AA), and colour is never the only way something is shown
- **Less motion:** zooms and slides are instant if your device is set to reduce motion
- **Lighthouse accessibility score: 100** for Home, Explore and Insights, in both languages, on phone and desktop (December 2026)

---

## How it was built

| | |
|---|---|
| **Framework** | [Next.js](https://nextjs.org) 16 and [TypeScript](https://www.typescriptlang.org) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) 4 |
| **Map** | [MapLibre GL JS](https://maplibre.org) 6, with the [OpenFreeMap](https://openfreemap.org) background map |
| **Hosting** | [Vercel](https://vercel.com): every change merged into `main` goes live automatically |
| **Built with** | [Claude Code](https://claude.com/claude-code), Anthropic's AI coding tool |

This is a learning project, built step by step with Claude Code. **[LEARNING.md](LEARNING.md)** explains every step in simple words, from installing Node.js to maps, data, languages and security.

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
app/                    The pages: home, explore, insights, compare, play, about, security
components/             The map, details panel, search, charts, game, header, footer…
lib/                    Constituency lists and helpers, security headers, English and Kannada text
public/data/            The data files, and how each one was made
public/fonts/           The Kannada font
public/images/          Map pictures used on the pages
scripts/                Data checks, and the tools that build the data files and map pictures
docs/                   Kannada review lists and the pictures on this page
LEARNING.md             What I learned building this, in plain words
```

---

## Report an error

Found a wrong name, result or boundary? Please say which constituency it is and, if you can, link to an official source.

- **On GitHub:** [open an issue](https://github.com/nikhilkumarvp8-stack/state-karnataka/issues/new) (issues are public)
- **By email:** [statekarnataka.contact@gmail.com](mailto:statekarnataka.contact@gmail.com)
- **On the site:** the map's details panel has a "Report an error" link that fills in the constituency for you

---

## Disclaimer

An independent, non-partisan learning project. Not affiliated with the Election Commission of India, any political party, or State (state.com).

For anything official, please use the [Election Commission of India's website](https://www.eci.gov.in).

---

Built by **Nikhil Kumar**
