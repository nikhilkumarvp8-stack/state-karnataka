# My Learning Notes

**Date:** 13 December 2026

## What we did today

1. **Checked my tools.** We ran "version" commands to see what was installed:
   - Node.js was installed but old (v20), so I **upgraded it to v26.15.0** from https://nodejs.org (Get Node.js → Windows Installer (.msi), x64).
   - npm came along with Node.js and is now **11.21.3**.
   - Git was already installed (**2.56.0**) with my name and email set.
2. **Created my first website**, called **State Karnataka**, using Next.js with TypeScript and Tailwind CSS.
3. **Made a simple homepage** with the heading "State Karnataka" and the line "Find your MLA and MP — every Karnataka constituency, mapped."
4. **Ran the website** and opened it at **http://localhost:3000**.
5. **Put my code on GitHub.** I made an empty repository, connected my project to it and pushed my code:
   https://github.com/nikhilkumarvp8-stack/state-karnataka
   - Before pushing, we checked that no secret files (like `.env`) would be uploaded.
   - GitHub first refused because my laptop was logged in to a different account. After I signed in as **nikhilkumarvp8-stack**, the push worked.
6. **Put my website online with Vercel.** Now anyone can visit it at:
   **https://state-karnataka.vercel.app**

## 17 December 2026: design, map, purpose, Explore and About pages

1. **New design.** I gave the site its own look:
   - an off-white background, with **deep red (#C8102E)** and **golden yellow (#FFCD00)** as accents (the Kannada flag colours)
   - a **header** on every page: the name on the left, links to Home, Explore and About on the right
   - a **footer** on every page: "Built by Nikhil Kumar" and the year
   - new **Explore** and **About** pages
   - It works on phones too: on very small screens the links move to a second row instead of getting cut off.
2. **Karnataka map.** The homepage now has a map of all **31 districts**:
   - The colour flows from yellow at the top to red at the bottom, with thin white borders between districts.
   - Each district's name is written in **Kannada** (Noto Sans Kannada font).
   - On a computer it sits on the right. On a phone it is faded behind the text.
3. **Where the map data came from.** I first looked at DataMeet, but its data is from the **2011 Census (only 30 districts)**. Vijayanagara was created later. So I used **OpenStreetMap**, which has all 31.
   - Licence: **ODbL**. I must give credit ("© OpenStreetMap contributors", which is in my footer) and share my map file under the same licence.
   - The map file is `public/data/karnataka-districts.geojson`. The README next to it explains what I changed.
   - Names are current: **Bengaluru North** was Bengaluru Rural, and **Bengaluru South** was Ramanagara.
4. **Purpose section.** The homepage now says why the site exists:
   - the subheading "Democracy works better when you know who represents you."
   - the Kannada line **ನಮ್ಮ ಕ್ಷೇತ್ರ, ನಮ್ಮ ಪ್ರತಿನಿಧಿ** ("Our constituency, our representative")
   - three cards: **Find your area**, **Know your representatives**, **Trust the facts**
   - The tone is kept neutral: no opinions, no party bias.
5. **Explore page.** Instead of an empty page, it now shows a **"Coming soon"** box and a progress list:
   - ✅ Website set up and live
   - ✅ Karnataka district map
   - ⏳ Constituency boundaries
   - ⏳ MLA and MP data (Election Commission of India)
   - ⏳ Search by PIN code
   - ⏳ Kannada and English

   To tick off a step later, I change `done: false` to `done: true` in `app/explore/page.tsx`.
6. **About page.** Titled "About State Karnataka", in the same style (red and yellow, cards, faded map). It has four sections:
   - **Why I built this:** people should know who represents them.
   - **Our principles:** **Non-partisan** (every party treated the same), **Verified data** (official sources with dates), **Privacy first** (no tracking, no personal data collected).
   - **Data sources:** OpenStreetMap for the map (ODbL), and the Election Commission of India for election results later.
   - **Who built this:** me, an MSc Cyber Security student at the University of Surrey, with a link to my GitHub code.
7. **Checked my privacy promise.** I checked what a visitor's browser does when it opens my site:
   - It only talks to my own website, with **no cookies** and **nothing saved** in the browser.
   - *Update, 18 December:* the Explore page's interactive map also downloads map tiles from **OpenFreeMap** (no cookies, no tracking, no IP addresses in their access logs). Every other page still only talks to my own website.
   - The Kannada and English fonts are **stored on my own site** (Next.js does this), so visitors' browsers don't contact Google.
   - Note: Vercel, my host, keeps basic server logs (like any web host). My own code doesn't collect anything.

### What I learned today

| Idea | In simple words |
|---|---|
| **Component** | A reusable piece of a page, like a LEGO brick. The header, footer and map are components, so I write them once and use them everywhere. |
| **Layout** | The frame around every page. The header and footer live there, so every page gets them automatically. |
| **SVG** | A picture made of drawing instructions ("draw a line from here to here") instead of pixels. It stays sharp at any size. My map is an SVG. |
| **GeoJSON** | A file of map shapes written as longitude/latitude points. |
| **Gradient** | A colour that slowly changes into another colour, like my yellow-to-red map. |
| **Responsive design** | Making a page change its layout to fit any screen: phone, tablet or computer. |
| **Licence** | The rules for using someone else's work. Always check it before using data or code from the internet. |
| **Cookie** | A small note a website saves in your browser to remember you. Trackers use them. My site sets none. |
| **Privacy by design** | Building privacy in from the start, for example by not collecting data I don't need, instead of adding it later. |

## 17–18 December 2026: constituency data

### Two kinds of constituency

Karnataka elects two kinds of representative, so it is divided up in two ways:

| | **Assembly constituency** | **Lok Sabha constituency** |
|---|---|---|
| Elects | an **MLA** (Member of the Legislative Assembly) | an **MP** (Member of Parliament) |
| Works in | the Karnataka Legislative Assembly, Bengaluru | the Lok Sabha, New Delhi |
| How many in Karnataka | **224** | **28** |
| Size | smaller | bigger: each one is made of **exactly 8** assembly constituencies |

Example: **Yelahanka** (assembly constituency 150) is part of the **Chikkballapur** Lok Sabha seat.
Seats don't always follow district lines. Yelahanka is in Bengaluru Urban district, but its Lok Sabha seat is Chikkballapur.

Some seats are **reserved**: only candidates from Scheduled Castes (**SC**) or Scheduled Tribes (**ST**) can stand there.
Karnataka has 36 SC and 15 ST assembly seats, and 5 SC and 2 ST Lok Sabha seats.

### Delimitation

**Delimitation** means drawing the borders of constituencies, so that each one has roughly the same number of people.
Karnataka's current borders come from the **2008 delimitation** and are still used today.
District borders have changed since then (for example, Vijayanagara district was created in 2021), but constituency borders have not.

### What I built

1. **Assembly file:** `public/data/karnataka-assembly.geojson`, with all 224 constituencies. Each has its number, name, district and Lok Sabha seat.
   - Source: **DataMeet** (OpenStreetMap doesn't have Karnataka's constituencies).
   - DataMeet had one extra shape: a 9.6 km² patch in Bengaluru with **no name and no number**. I left it out rather than guess which constituency it belongs to.
   - DataMeet's districts were from 2001, so I worked out each constituency's **current** district by checking which district its area mostly falls in.
   - I fixed a missing "SC" marker for Mahadevapura, so the SC/ST counts match the official numbers.
2. **Lok Sabha file:** `public/data/karnataka-loksabha.geojson`, with all 28 seats. I made it by **joining up** the 8 assembly constituencies in each seat, so the two files always fit together perfectly.
   - The unnamed Bengaluru patch belongs to **Bangalore South**, because both of DataMeet's own Lok Sabha maps say so.
3. **Explore page preview:** the Explore page now draws all 224 constituencies from the real data file. Hovering over one shows its name. "Constituency boundaries" is ticked (3 of 6 done). *(Replaced by the interactive map on 18 December.)*
4. **Credits:** the About page now has a **Data sources** section, with a card for each dataset (its source, its licence and what I changed). The footer credits both sources and links to it.

### Data licences

A **licence** is the rules for using someone else's work. The ones I met:

| Licence | In simple words | Used for |
|---|---|---|
| **CC0** | Public domain. Use it however you like, no conditions. | (DataMeet's simplified Lok Sabha map, which I didn't need) |
| **CC BY** (Attribution) | Use it freely, but **give credit**, link to the licence and say what you changed. | My assembly and Lok Sabha files (DataMeet, CC BY 2.5 India) |
| **CC BY-SA** (ShareAlike) | Like CC BY, but anything you make from it must be **shared under the same licence**. | (DataMeet's detailed Lok Sabha map, which I didn't use) |
| **ODbL** | For databases. Give credit, and share changed versions of the data under the ODbL too. | My district file (OpenStreetMap) |

Rule I follow: **check the licence before using any data**, put the credit wherever the data is shown, and write down what I changed (`public/data/README.md`).

### Simplifying shapes

Real borders have thousands of tiny wiggles. A phone doesn't need all of them, so I **simplify** the shapes to make the files smaller.

- The first method I tried kept only a percentage of the points. It made the small city constituencies in Mysuru lose almost their whole shape. ❌
- The better method: **no border may move more than 200 metres**. Small seats keep their shape and big seats lose only tiny details. ✅
- I measured the result: half the constituencies changed by 0.1% of their area or less. The worst changed by under 3%.
- File sizes: assembly 457 KB, Lok Sabha 182 KB. Websites send files **compressed**, so a phone downloads only about 107 KB and 48 KB.

### Data checks

I wrote a check script that I can rerun anytime:

```powershell
npm run check:data
```

It checks that:
- there are 224 assembly and 28 Lok Sabha constituencies, numbered correctly, with no gaps or duplicates
- every constituency has a name and a district
- every assembly constituency's Lok Sabha seat exists

It also shows the file sizes and 10 random constituencies, so I can spot-check them myself.

**A check is only useful if it can fail.** I tested it on a deliberately broken copy (with one constituency deleted, one number duplicated and one district blanked) and it caught all three.

### Still to check

- The boundaries haven't been compared with the **official** Election Commission maps yet.
- Which assembly constituency the 9.6 km² Bengaluru patch belongs to.
- The Election Commission's terms of use, before adding any election results.

### New words

| Word | In simple words |
|---|---|
| **MLA** | Member of the Legislative Assembly: my representative in the state assembly. |
| **MP** | Member of Parliament: my representative in the Lok Sabha. |
| **Constituency** | The area whose voters elect one representative. |
| **Delimitation** | Drawing constituency borders so each has about the same number of people. |
| **Reserved seat (SC/ST)** | A seat where only Scheduled Caste or Scheduled Tribe candidates can stand. |
| **Enclave** | A small piece of one area completely surrounded by another. |
| **Attribution** | Giving credit to whoever made the work I'm using. |
| **Simplify** | Removing tiny details from shapes to make a file smaller. |
| **Compression** | Squeezing a file smaller for sending. The browser unsqueezes it automatically. |

## 18 December 2026: the interactive map

The simple preview on the Explore page is now a **real interactive map**, like a small Google Maps for Karnataka's 224 constituencies.

### What I built

1. **A big map** on the Explore page: full width, about three-quarters of the screen tall. The page now shows the map **first**, and the "Coming soon" progress box comes after it.
2. **Zoom and drag:** zoom with the mouse wheel, by pinching on a phone, or with the **+ and –** buttons. Drag to move around.
3. **Limits:** you can't drag far away from Karnataka or zoom out to the whole world. North always stays at the top.
4. **Hover and tap:** move the mouse over a constituency (or tap it on a phone) and it lights up gold with a thick red border. A small label says, for example, **"Shivajinagar (162) · Bengaluru Urban"**.
5. **Names on the map:** when you zoom in far enough, the constituency names appear on the map. They're hidden when zoomed out, so the map doesn't look cluttered.
6. **Reset view:** a button that zooms back to all of Karnataka.
7. **Credits** for every data source on the map, on the About page and in the footer.

### MapLibre

**MapLibre GL** is a free, open-source toolkit for putting interactive maps on a website. It draws the map with the computer's or phone's graphics chip (the "GL" part), so zooming and dragging stay smooth. It's free to use (BSD licence), and I installed it with `npm install maplibre-gl`.

### Base map tiles

The **base map** is the background: roads, rivers, coastline, town names and other states. Mine comes from **OpenFreeMap** (its light "Positron" style). It's free, needs **no API key**, sets **no cookies**, and says it keeps no IP addresses in its access logs.

The base map arrives in **tiles**: small square pieces. The browser only downloads the tiles for the part of the map you're looking at, and fetches more as you move or zoom. That's why a map of the whole world can load quickly.

**Privacy note:** the Explore page now downloads tiles from OpenFreeMap's servers. The rest of my site still only talks to my own website.

### Layers

A map is built like a stack of see-through sheets. Each sheet is a **layer**:

```
  5. Constituency names  (only when zoomed in)
  4. Thick red border    (only around the highlighted constituency)
  3. Thin red outlines   (all 224 constituencies)
  2. Light yellow fill   (all 224 constituencies)
  1. Base map            (roads, rivers, towns, from OpenFreeMap)
```

- A **source** is the data (my `karnataka-assembly.geojson` file). A **layer** is one way of drawing that data. The same source can be drawn by several layers: here as a fill, outlines and a highlight.
- I put my layers **underneath the base map's town names**, so the towns stay readable.
- A **symbol layer** draws text or icons. The names layer has a **minimum zoom**: below that zoom it isn't drawn at all. Names that would overlap are skipped automatically.

### Map events: hover and tap

An **event** is the browser saying **"something just happened"**: the mouse moved, the user tapped, the map finished loading.
My code **listens** for an event and says *"when this happens, run this function"*.

| Event | When it happens | What my map does |
|---|---|---|
| `load` | The map has finished starting up | Add my data and layers |
| `mousemove` | The mouse moves over a constituency | Pointer cursor, highlight it, move the label |
| `mouseleave` | The mouse leaves all constituencies | Normal cursor, remove the highlight |
| `click` | A mouse click, or a **tap** on a phone | Highlight what was tapped, or clear if tapped outside |

- **Phones can't hover**, so the code asks the browser *"can this device hover?"* Phones answer no, so they only use taps.
- To make the highlight fast, each constituency gets a tiny on/off note called **feature state** ("active" or not). The colour rule is *"if active, gold; otherwise light yellow"*, so only one shape changes. Nothing is reloaded.
- The label is added as **plain text, not HTML**, so a name can never accidentally run as code. That's a good security habit.

### Fit bounds

**Bounds** are a box drawn around an area: its west, south, east and north edges. **Fit bounds** means *"zoom and move the map so this whole box fits on the screen"*.
- When the page opens, the map fits Karnataka's bounds, with a little space around it. This works on any screen, phone or computer.
- **Reset view** does the same thing again.
- To stop people dragging away, I don't use a box (on a wide screen it would cut Karnataka off). Instead, the map's **centre** must stay within Karnataka plus about 50 km.

### Attribution

**Attribution** means giving credit for the data I use. Every licence I use asks for it:

| What | Credit |
|---|---|
| Base map | OpenFreeMap © OpenMapTiles, data from OpenStreetMap |
| Constituency boundaries | DataMeet India community, CC BY 2.5 India (modified) |
| District boundaries | © OpenStreetMap contributors, ODbL |

- MapLibre shows the credits in the **corner of the map** automatically. On a phone it folds into a small ⓘ button once you touch the map.
- The same credits are in the **footer** of every page and on the **About page**.

### Problems I solved

- **The map was stuck on "Loading…"**. MapLibre does its heavy work in a background helper called a **web worker**, and the browser couldn't find the worker's file. My fix: a small script (`scripts/copy-maplibre-worker.mjs`) copies it into `public/maplibre/` automatically before every `npm run dev` and `npm run build`.
- **On small phones the map started too low.** I made the heading smaller on phones and moved the help text below the map.

### Still to do

- Check on my own phone and laptop how fast the map really loads.
- ~~Make the map usable with a **keyboard**~~ (done on 18 December: see the accessibility section below).

### New words

| Word | In simple words |
|---|---|
| **MapLibre** | A free toolkit for interactive maps on websites. |
| **Base map** | The background map: roads, rivers, towns. |
| **Tile** | A small square piece of map. Only the tiles you can see are downloaded. |
| **Layer** | One "see-through sheet" of the map, drawing data in one way (fill, line or text). |
| **Source** | The data a layer draws from. |
| **Event** | The browser saying "something happened" (hover, tap, load). |
| **Feature state** | A small note attached to one shape, like "active", used to change its colour quickly. |
| **Fit bounds** | Zoom and move the map so a whole area fits on screen. |
| **Web worker** | A helper script that does heavy work in the background so the page stays smooth. |
| **API key** | A password-like code some services need. OpenFreeMap needs none. |

## 18 December 2026: details panel, shareable links and accessibility

### What I built

1. **Click a constituency → details panel.** It stays highlighted, the map zooms smoothly to fit it, and a panel shows its name and number, district, Lok Sabha seat and reserved category (General / SC / ST), plus a "MLA and MP details coming soon" card citing the Election Commission of India.
2. **A link for every constituency**, e.g. `/explore/ron`. Clicking changes the address bar, opening the link opens that constituency, the Back button works, and each page has its own tab title like **"Ron (67) · State Karnataka"**.
3. **A friendly "Constituency not found" page** for links that don't exist, like `/explore/abcxyz`.
4. **Keyboard and screen-reader support**: a "Find a constituency" search that works with only a keyboard.

### Click events

A **click event** is the browser saying "someone clicked here". On a phone, a **tap counts as a click**.
When the map gets a click, it asks *"is there a constituency under this point?"*:
- **Yes:** select it (go to its link).
- **No** (sea or another state): close the panel.

Hover (mouse only) and click are separate: hover shows a quick label, while click *selects* a constituency and opens its panel.

### React state

**State is a component's memory of "what's true right now".** When state changes, React redraws everything that depends on it.

```ts
const [details, setDetails] = useState(null);   // the constituency data, once loaded
```

- First, "which constituency is selected" was kept in state. Changing it made the panel slide in **and** the map highlight and zoom, all from one change.
- Then I moved that memory into the **web address** (see Routing below). The address *is* the state now, which is why sharing links and the Back button just work.

### Side panel and bottom sheet

- **On computers:** a **side panel** slides in from the right, on top of the map. The map leaves room for it when zooming.
- **On phones:** the same panel becomes a **bottom sheet** that slides up from the bottom, with a little grab handle, because phone screens are narrow.
- It's the **same component**, just placed differently depending on screen width (Tailwind's `md:` prefix means "on screens 768 pixels or wider").
- Close it with the **X** button, the **Escape** key, or by clicking outside Karnataka.

### URL slugs

A **slug** is the short, web-safe version of a name used in an address: lower case, with spaces and dots turned into hyphens.

| Name | Slug | Address |
|---|---|---|
| Ron | `ron` | `/explore/ron` |
| K.R.Pura | `k-r-pura` | `/explore/k-r-pura` |
| C.V. Raman Nagar | `c-v-raman-nagar` | `/explore/c-v-raman-nagar` |

- `npm run data:index` makes the list of all 224 slugs (`lib/constituencies.json`), and refuses to continue if two constituencies would get the same slug.
- `npm run check:data` now also checks that every constituency has a unique, web-safe slug.

### Routing

**Routing** is how the website decides which page to show for which address. In Next.js, **folders are routes**:

```
app/explore/page.tsx          →  /explore
app/explore/[slug]/page.tsx   →  /explore/anything   (the [square brackets] part changes)
app/explore/layout.tsx        →  shared by both: the heading and the map
```

- The map lives in the **layout**, so it **stays on screen** when you move between constituencies. Only the address, title and panel change.
- All 224 constituency pages are **built ahead of time** (`generateStaticParams`), so shared links open instantly.
- Clicking a constituency doesn't reload the page. It changes the address with `router.push`, and the browser remembers each step, so **Back** and **Forward** work.

### 404 pages

**404** is the web's code for **"page not found"**.
- `app/explore/[slug]/not-found.tsx` is my friendly "Constituency not found" card, with a "Back to the full map" button.
- It tells search engines **not to list** the page ("noindex").
- On Vercel, bad links return a real **404**. On my laptop they returned 200, because of how the local server starts sending the page before the check finishes.

### Input validation

**Input validation** means checking anything a visitor sends you before using it. **The web address counts as input**: anyone can type anything into it.

My rules:
- **Only accept known values.** The page looks the slug up in my list of 224. Anything else (typos, capital letters, `<script>` tricks) is simply "not found". This is called an **allow-list**, and it's safer than trying to block bad things one by one.
- **Never show raw input back.** The "not found" page and title never repeat what was typed. If they did, an attacker could make my site display their text or code (**cross-site scripting**, XSS).
- **Show data as text, not HTML.** Names go into the page as plain text, so they can never run as code.

I tested this with bad addresses like `/explore/%3Cscript%3E…`: all of them were "not found", and none of the typed text appeared on the page.

### Accessibility

**Accessibility** (often written **a11y**) means making the site usable by everyone, including people who use only a keyboard or a **screen reader** (software that reads the page aloud for blind or low-vision people).

What I added:

| Change | Why |
|---|---|
| **"Find a constituency" search**: type, or use ↓ ↑, Home/End and Enter, then Escape to close | A keyboard can't point at a shape on a map, but it can move through a list |
| It follows the standard **combobox** pattern (ARIA roles like `combobox`, `listbox` and `option`) | Screen readers already know how to use it and read each highlighted option |
| **"3 constituencies found"** is read aloud while typing (a "live region") | Blind users know whether the search worked |
| **Focus moves** to the constituency name when the panel opens, and **back** to the search or map when it closes | Keyboard users never get lost or thrown to the top of the page |
| The panel has a **name and description**, and the X button says **"Close details for Ron"** | An "X" icon means nothing to a screen reader |
| The map has a **spoken description**, and the mouse-only hover label is **hidden** from screen readers | Avoids confusing or repeated announcements |
| A **red focus ring** on everything you can Tab to | Keyboard users can see where they are |
| The closed panel **can't be reached** with Tab, and animations are skipped for people who ask for **less motion** | Less confusion and less dizziness |

**ARIA** labels are extra, invisible labels that tell screen readers what something is and what state it's in (open, closed, selected).

To try it with a real screen reader on Windows: **Ctrl + Windows + Enter** starts or stops **Narrator**.

### New words

| Word | In simple words |
|---|---|
| **Click event** | The browser saying "someone clicked (or tapped) here". |
| **State** | A component's memory of what's true right now. Change it and the page updates. |
| **Side panel / bottom sheet** | A details box that slides in from the side (computers) or up from the bottom (phones). |
| **Slug** | The web-safe short name in an address, like `k-r-pura`. |
| **Routing** | Choosing which page to show for which address. |
| **Dynamic route** | A page whose address has a changing part, like `[slug]`. |
| **404** | "Page not found". |
| **Input validation** | Checking anything a visitor sends before using it. |
| **Allow-list** | Only accepting values from a list of known-good ones. |
| **XSS (cross-site scripting)** | An attack where someone sneaks their own code into a website's page. |
| **Accessibility (a11y)** | Making a site usable by everyone, including keyboard and screen-reader users. |
| **Screen reader** | Software that reads the page aloud. |
| **ARIA** | Invisible labels that tell screen readers what things are. |
| **Focus** | Which element the keyboard is "on" right now. |

## 19 December 2026: election results, checked and shown

### What I built

1. **2023 Assembly results** for all 224 seats, and **2024 Lok Sabha results** for all 28 seats, from the **Election Commission of India (ECI)**.
2. **By-elections**: 6 seats had a by-election after 2023, so they show the by-election winner as the current MLA.
3. **The constituency panel now shows your MLA and MP**: name, party, margin, runner-up, when they were elected, and a "Source · Data as of" line linking to the exact ECI page or file. There is a "Report an error" link too.
4. **`npm run check:data`** now checks the election data as well.

### The golden rule: never type election facts by hand

Every name and number was **copied by a script from a downloaded official file**, never typed in or remembered.
- The original files are kept **untouched** in `data/sources/` on my laptop. Only their **manifests** (where each came from, when, and its fingerprint) go on GitHub, because ECI's terms say its content is its property. `npm run data:fetch-sources` downloads them again and checks the fingerprints.
- If a fact isn't in a file, it stays **empty**. For example, the 2024 by-elections have no poll date in our sources, so none is shown.

### Where the files came from

| Data | Source | How |
|---|---|---|
| Assembly 2023 | ECI's counting-day results pages | Saved copies from the **Wayback Machine** (ECI's own archive server would not connect from here) |
| By-elections since 2023 | ECI's by-election results pages, plus ECI's report spreadsheets for 2026 | Wayback Machine, plus eci.gov.in |
| Lok Sabha 2024 | ECI's official **Statistical Report** | Downloaded from eci.gov.in |

### Fingerprints (SHA-256)

A **fingerprint** is a long code worked out from a file's exact bytes. Change one letter and the code changes completely. The build scripts check every fingerprint before reading a file, so a changed file is caught at once.

### Checking against a second source

Each result was compared with a different ECI document. Two examples:
- **Assembly:** seats won per party from the seat pages matched ECI's party-wise page exactly (INC 135, BJP 66, JD(S) 19, IND 2, KRPP 1, SKP 1).
- **Lok Sabha:** the winners list matched the full candidate table, the candidates' votes added up to the valid votes, and 22 seats also matched ECI's counting-day pages.

The scripts **stop and write nothing** if anything doesn't match. This caught real mistakes in my own code twice.

### Proving the checks work

To prove a check works, I gave it a copy of the data with **mistakes planted on purpose**: a missing seat, a negative margin, a misspelt party. It caught every one. A check that has never failed might not be checking anything.

### Loading data only when it's needed

The results file (about 9 KB compressed) is loaded with `import()` only when the map opens, so the homepage stays fast:

```ts
const results = await import("@/lib/seat-results.json");
```

### Terms of use

ECI's terms say its content is ECI's property under Indian copyright law. The site shows only **public results** (names, parties, votes and margins), credits ECI and links to the exact source.

### New words

| Word | Meaning |
|---|---|
| **By-election** | An extra election for one seat when it becomes empty between general elections. |
| **Margin** | How many more votes the winner got than the runner-up. |
| **NOTA** | "None of the Above", a choice on the voting machine; ECI doesn't count it in "valid votes". |
| **Wayback Machine** | The Internet Archive's library of old copies of web pages, with the date each was saved. |
| **Manifest** | A list of files with where each came from, when, and its fingerprint. |
| **SHA-256 fingerprint** | A code worked out from a file's bytes; any change to the file changes the code. |
| **CSV** | A plain text table: one row per line, values separated by commas. |
| **Cross-check** | Comparing the same fact in two independent sources. |
| **Dynamic import** | Loading a piece of code or data only when it's needed, instead of with the page. |

## 19 December 2026: party colours on the map

Each constituency is now coloured by its **current** MLA's party. A by-election winner counts as the current MLA. There's a legend with the seats each party holds, and a **Colours off** switch.

### What a choropleth map is

A **choropleth map** ("area-colour map") fills each area with a colour that stands for something about it, here the party of its representative. One look shows patterns no table can, such as which regions lean which way.

But a choropleth map can mislead:
- **Big areas look important.** A huge rural seat and a tiny city seat each elect **one** MLA, yet the big one covers far more of the map. That's why the legend gives **seat counts**, not areas.
- **The colours themselves send messages.** A party in bright red can look "alarming", and one in pale grey can look "unimportant". So the colours have to be chosen carefully and fairly, below.

How it's drawn: MapLibre gives each shape its fill colour with a **match rule** ("if the constituency number is one of these, use blue…"). The rule is built from the election data, never typed in by hand.

### Legends: the map's key

A map without a legend is a puzzle. Mine shows, for each party:
- a **colour swatch** (a small square of the colour);
- its name: ECI's short name, like **INC**, where ECI has one, otherwise the full name (no made-up abbreviations);
- **how many seats** it holds now.

Rules I follow:
- **Counted from the data, never typed:** the counts must add up to **224** (or **28** on the Lok Sabha map), or the data build stops.
- **Biggest first:** sorted by seats, so the order comes from the data, not from me.
- **Source shown under the legend:** "Colours show the current representative's party. Source: Election Commission of India."

### Using colour fairly

- **Familiar colours:** INC blue, BJP saffron and JD(S) green, as they're usually shown, so people don't have to relearn them.
- **The same treatment for every party:** the same see-through strength on the map, the same label shape and size, and the same thin white borders. No party gets a brighter or bolder style.
- **No party in the site's own colours:** the site's brand red and gold aren't used for any party. The "selected" border is dark, so it never looks like a party colour.
- **Neutral greys for independents and small parties,** each a clearly different lightness, so none looks like a big party or an empty area.
- **No surprises:** if a seat ever goes to a party without a chosen colour, the data build **stops** until one is chosen on purpose.

### Accessibility and colour blindness

About **1 in 12 men** and **1 in 200 women** have some colour blindness. The most common kind makes red and green hard to tell apart. So:
1. **Never rely on colour alone.** The party's name is always in text: the hover label ("Harapanahalli (104) · Vijayanagara · IND"), the panel, and the legend.
2. **Test the colours with a simulation.** A script changes each colour the way it looks with **protanopia**, **deuteranopia** and **tritanopia** (the three main kinds), then measures how different each pair looks. That measure is **ΔE**; above about 10 is easy to tell apart. My closest pair scores 10.9.
3. **Check text contrast.** Text on each coloured label must have a contrast of at least **4.5 to 1**, the standard for readable text. That's why JD(S) green uses white text and INC blue uses dark text.
4. **Repeat the tests automatically.** `npm run check:data` runs all of these, so a future colour change can't quietly break them.

**The test caught a real problem:** my first light grey looked almost the same as the map background for people with tritanopia (ΔE 3), so a seat in that colour would have looked empty. I darkened it.

### Toggles: letting people turn colours off

Some people find a coloured map too busy, or want to look at the boundaries without party politics. The **Colours off** button switches back to the plain map. The labels in the panel turn neutral too, and the legend keeps its counts.

Two kinds of switch on this page:

| | "Colours off" | "Assembly \| Lok Sabha" |
|---|---|---|
| What it is | A **button** that flips something on or off | A **radio group**: choose one of two |
| Keyboard | Tab to it, then Enter or Space | Tab to it, then the arrow keys |
| What it changes | Only how things look | The map, and the web address |

Choosing the right pattern matters: screen readers tell people what each one is and how to use it.

### New words

| Word | Meaning |
|---|---|
| **Choropleth map** | A map where each area is filled with a colour that stands for something about it. |
| **Legend** | The key that explains what each colour on a map means. |
| **Swatch** | A small square showing one colour. |
| **Colour blindness simulation** | Changing colours the way a colour-blind eye sees them, to test a design. |
| **Protanopia, deuteranopia, tritanopia** | The three main kinds of colour blindness: red-weak, green-weak and blue-weak. |
| **ΔE (delta E)** | A number for how different two colours look to people. |
| **Contrast ratio** | How much lighter one colour is than another; 4.5 to 1 or more keeps text readable. |
| **Toggle** | A control that switches something on and off. |
| **Paint property** | A MapLibre setting for how a layer is drawn, such as its fill colour. It can change without reloading the map. |

## 19 December 2026: Assembly and Lok Sabha maps

A switch above the map changes between **Assembly (224 MLAs)** and **Lok Sabha (28 MPs)**. Each of the 28 Lok Sabha seats has its own link, such as `/explore/lok-sabha/mysore`. Its panel shows the MP and the 8 assembly constituencies inside it; clicking one opens it on the assembly map.

### How the Lok Sabha map is built

- **Boundaries:** each Lok Sabha seat is made of exactly **8 assembly constituencies**, so its boundary was made by joining those 8 shapes (from DataMeet's data).
- **Two sets of layers:** the map has one set of layers for assembly seats and one for Lok Sabha seats. The switch shows one set and hides the other (**layer visibility**), so nothing reloads.
- **Same colour rules:** Lok Sabha seats are coloured by the MP's party, using the same colours and the same fairness and accessibility tests. Their legend must add up to **28**: BJP 17, INC 9, JD(S) 2.
- **The panel:** a Lok Sabha seat's panel shows its MP, and lists its 8 assembly constituencies as links. That's how the two maps connect: Lok Sabha seat → assembly constituency → its MLA.
- **Checked by the data check:** `npm run check:data` confirms every assembly constituency belongs to **exactly one** Lok Sabha seat, the right one.

### The address decides everything

The view and what's selected both come from the web address, so links, Back and Forward all just work:

| Address | Shows |
|---|---|
| `/explore` | Assembly map |
| `/explore/ron` | Assembly map, Ron open |
| `/explore/lok-sabha` | Lok Sabha map |
| `/explore/lok-sabha/mysore` | Lok Sabha map, Mysore open |

**Folder names decide addresses.** `app/explore/lok-sabha/[slug]/page.tsx` makes the Lok Sabha addresses. A fixed folder name like `lok-sabha` wins over a fill-in-the-blank one like `[slug]`, so `/explore/lok-sabha` never gets mistaken for an assembly constituency. To make sure it never happens, the data script stops if any constituency would get the slug `lok-sabha`.

### A switch that works for everyone: the radio group

The switch is a **radio group**, the standard pattern for "choose one of these":
- **Tab** reaches the chosen option.
- **Arrow keys**, Home and End move between options.
- **Screen readers** announce "Map view, radio group, Lok Sabha, selected, 2 of 2".

A hidden message also says what changed, e.g. "Showing the Lok Sabha map: 28 constituencies, coloured by each MP's party."

**Problem I solved:** at first, pressing an arrow key opened a panel that **took the keyboard focus away** from the switch. Now focus stays on the switch when the switch caused the change.

### New words

| Word | Meaning |
|---|---|
| **Radio group** | A set of options where exactly one is chosen, like old radio station buttons. |
| **ARIA** | Extra labels in the HTML (like `role="radio"` and `aria-checked`) that tell screen readers what something is. |
| **Focus** | Which part of the page the keyboard is "on" right now. |
| **Live region** | A part of the page whose changes screen readers read out automatically. |
| **Layer visibility** | Showing or hiding one MapLibre layer without removing it. |

## 19 December 2026: PIN code search

Type a 6-digit PIN code, e.g. `560001`, in the search box to see which constituencies it's **likely** in:
- **One likely constituency:** the map opens it straight away, e.g. "PIN 560003 is most likely in Malleshwaram (157)."
- **Several:** a list of them, each with its MLA and party, e.g. "PIN 560001 covers parts of these constituencies:".

### PIN codes vs constituencies

They're drawn for **different jobs**:
- **A PIN code** is for delivering post. India Post draws its areas around post offices and delivery routes.
- **A constituency** is for elections. The Delimitation Commission draws its borders so each covers a roughly similar population.

Their borders **don't line up**. From India Post's data, after the 10 km rule below:

| Karnataka's 1,359 PIN codes | |
|---|---|
| Likely in **one** constituency | 774 |
| Cover **several** constituencies (up to 5) | 556 |
| Can't tell (no usable location) | 29 |

**A PIN code can only ever give a likely answer.** The official way to know your constituency is your entry in the voter list, so every PIN result links to ECI's official voter search: **electoralsearch.eci.gov.in**. I found that address on ECI's own home page, rather than typing it from memory.

### data.gov.in and the GODL licence

- **data.gov.in** is the Government of India's **Open Government Data Platform**. Ministries publish data there for anyone to use. India Post's **All India Pincode Directory** is there, updated monthly.
- **Download:** it needs a form with a **CAPTCHA** (a picture code only a person should answer), so I downloaded it myself into `data/sources/indiapost/`.
- **Record:** a `manifest.json` records where the file came from, the dates and its **fingerprint**. The download link contained the website's access key, so that was **left out** of the record.
- **Licence:** the data is under the **Government Open Data License – India (GODL)**. In simple words:
  - ✅ **You may:** use it for free, change it and publish it, even in products and services, even commercially.
  - ✍️ **You must** credit the source with the licence's **attribution statement**: provider, year, dataset name, website, date and link, plus the licence's name and link. Mine is on the About page, in the footer and under every PIN result.
  - 🚫 **You must not** suggest the government endorses your site.
  - ⚠️ **No guarantee:** the providers aren't responsible for errors, and may stop updating.

### Point in polygon: which constituency is a post office in?

Most post offices have a **latitude and longitude**. To find which constituency a point is in, the script draws an imaginary line from the point towards the east and counts how many times it crosses the constituency's border:
- **odd** number of crossings = **inside**;
- **even** = **outside**.

This is called **ray casting**. A quick first check skips constituencies whose **bounding box** (the rectangle around the shape) doesn't contain the point, so it's fast.

### Uncertainty and honest design

India Post's data has real problems:
- **No location:** 1,280 of 9,658 offices.
- **Garbled locations:** some latitude/longitude pairs are **swapped or broken**. One Chitradurga office was placed in Belgium (51.15°N, 3.59°E).
- **Wrong district:** some locations are **hundreds of km** from the office's own district. One office in Bidar district had a location in Tumakuru, 476 km away.

How the site stays honest about that:
1. **The 10 km rule.** A location is only used if it's inside the district India Post gives for that office, or within 10 km of it. Anything else is listed in `data/pincodes-report.json` and **never "fixed" by guessing**.
2. **The site says "likely",** and how many post offices fall in each constituency (e.g. "7 of 9 post offices").
3. **It admits when it can't tell.** For 29 PIN codes no office has a usable location, so the site says "we can't tell its constituency" instead of picking one.
4. **It points to the official source:** ECI's voter search, for a definite answer.
5. **The checks catch mistakes.** `npm run check:data` fails if any office is placed without a location, or outside the 10 km rule. A safety check also caught "Bengaluru North" almost being matched to "Bengaluru South", which are only 2 letters apart.

An honest "I'm not sure" is better than a confident wrong answer, especially for something like "who is my representative?".

### Input validation: checking what people type

The search box sorts every input into one kind before doing anything:

| Typed | Treated as | Message |
|---|---|---|
| `162` (1–3 digits) | Constituency number | Normal search |
| `5600` (4–5 digits) | A PIN being typed | "PIN codes have 6 digits. Keep typing…" |
| `560001` or `560 001` | A PIN code | The answer |
| `56000123` (7+ digits) | Too long | "That's too many digits…" |
| `56000l` (digits and letters) | Not valid | "A PIN code is 6 digits only…" |

**Never repeat raw input.** The page only ever shows back a PIN that has passed the "exactly 6 digits" check. Anything else typed, like `<b>560001</b>`, is **never put on the page**. React also turns text into plain text, never code, as a second safety layer. Not-Karnataka PINs get a friendly message using Karnataka's real range (560001 to 591346), which comes from India Post's own list.

### Privacy: PIN searches never leave the browser

A PIN code says roughly **where someone lives**, so it's personal. The search is built so nobody learns it:
- **Same download for everyone:** the lookup list (about 68 KB) is identical whatever you type, so the server can't tell what anyone searched for.
- **No messages:** the lookup happens **in your own browser**. No message is sent with the PIN in it.
- **Not in the address:** the PIN never appears in the web address, only the constituency you choose does.
- **Nothing saved:** no cookies, no browser storage, no logs, no analytics.

**I tested it:** after many searches, none of the page's 41 network requests contained a typed PIN, and the browser's storage was empty. The site tells visitors too: "Searches stay in your browser and aren't saved."

### New words

| Word | Meaning |
|---|---|
| **PIN code** | Postal Index Number: India's 6-digit postcode. Karnataka's run from 560001 to 591346. |
| **Delimitation** | Drawing election constituency borders, done by the Delimitation Commission. |
| **Open data** | Data published so anyone can use it, under a clear licence. |
| **GODL** | Government Open Data License – India, the licence for data.gov.in data. |
| **Attribution statement** | The exact credit line a licence asks you to show. |
| **Point in polygon** | Working out whether a point lies inside a shape. |
| **Ray casting** | Counting border crossings along a line to test "inside or outside". |
| **Bounding box** | The smallest rectangle around a shape, used for a quick first check. |
| **Uncertainty** | How sure (or unsure) an answer is. Good design shows it honestly. |
| **Input validation** | Checking what someone typed before using it. |
| **CAPTCHA** | A small test, like typing letters from a picture, that proves a person is using the website. |

## 23 December 2026: English and Kannada (i18n)

The whole site now works in **English and Kannada**. The switch "English | ಕನ್ನಡ" is in the header. English pages keep their old addresses (`/explore/ron`) and Kannada pages start with `/kn` (`/kn/explore/ron`), so a shared link opens in the language it was shared in.

### What "i18n" means

**i18n** is short for **internationalisation**: there are 18 letters between the "i" and the "n". It means building a site so it **can** show more than one language. The text isn't written straight into the pages; each page asks for "the text with this ID, in this language".

Putting a language in is called **localisation** (**l10n**, 10 letters between "l" and "n").

### Translation files: one list per language

All the site's words live in two files:
- `lib/i18n/dictionaries/en.ts`: English.
- `lib/i18n/dictionaries/kn.ts`: Kannada, with **the same IDs**.

For example, ID `nav.explore` is "Explore" in English and "ಅನ್ವೇಷಿಸಿ" in Kannada. Things I learned:
- **TypeScript checks nothing is missing.** If an ID is in English but not in Kannada, the code won't build.
- **Blanks, not glued sentences.** A sentence like "PIN {pin} is in {district}" keeps the blanks inside it, because word order changes between languages. In Kannada, "in" becomes an ending on the word: "{district} ಜಿಲ್ಲೆಯಲ್ಲಿ". Building a sentence from English pieces would give broken Kannada.
- **No HTML in translations.** Bold words are written `**like this**` and links are blanks, so a translation can never put code on the page.
- **`npm run i18n:review`** writes `docs/i18n/review-en-kn.md`, every text side by side. It fails if the two lists don't match, or a blank like `{name}` is missing in one language.

### Remembering the visitor's choice, privately

When someone clicks a language, the choice is saved in **their own browser** (`localStorage`). It is never sent to the server, and there are **no cookies**. On their next visit an English page moves them to the Kannada one. A shared `/kn/...` link always stays Kannada, whatever was saved.

### The lang attribute: telling screen readers the language

Every page starts with `<html lang="en">` or `<html lang="kn">`. A **screen reader** uses this to pick the right voice and pronunciation. Without it, Kannada text might be read out letter by letter with English sounds. Inside Kannada pages, English bits (people's names, party names) are marked `lang="en"`, so they're read in English.

### Fonts for Indian scripts

- **Not every font has Kannada letters.** Geist (the site's main font) only has Latin letters, so Kannada uses **Noto Sans Kannada** (free, SIL Open Font License). The font list says "Geist first, then Noto": each letter uses the first font that has it.
- **Kannada letters join.** For example, ಕ + ್ + ಷ becomes ಕ್ಷ. Doing this needs **text shaping**. Browsers do it well, but two tools don't:
  - the **map drawing tool** (MapLibre) showed ಹುಬ್ಬಳ್ಳಿ as ಹುಬ್‌ಬಳ್‌ಳಿ, so names drawn on the map stay in English;
  - the **share-picture tool** has the same problem, so link previews stay in English.

  Everything else (panel, search, hover labels) shows proper Kannada.
- **Only download what's needed.** The Kannada font downloads only when a page shows Kannada letters. English pages like Explore download 2 font files (52 KB) instead of 3 (140 KB).
- **Kannada needs more room.** Kannada letters have parts above and below the line, so Kannada headings get more line height. Kannada has no capital letters, so "UPPERCASE" styling is switched off for it.

### Native-speaker review

I can't fully judge translations or Kannada place names myself, and neither can an AI. So:
- **Everything is listed for checking:** `docs/i18n/review-en-kn.md` (234 pieces of site text) and `docs/i18n/kannada-place-names.md` (224 + 28 + 31 place names).
- **Place names are marked "needs review".** No official Kannada list could be downloaded from here; the Karnataka Legislative Assembly's bilingual list doesn't open from outside India. So the names were written for the site and compared with **Wikidata** (a free public database written by volunteers, not official): 88 agree and 11 differ, and every difference is shown for checking.
- **Honest on the page too:** the About page says the Kannada names aren't official, and every Kannada panel shows the **official English name** from ECI next to the Kannada one.
- **`npm run check:data`** fails if any constituency or district has no Kannada name or isn't in Kannada letters, and reminds me the names still need review.

### Why people's names are not translated

MLA, MP and candidate names stay **exactly as ECI writes them**, in English, on Kannada pages too:
- **A name belongs to its person.** Only they know how it's spelled in Kannada; a guess could be wrong or even rude.
- **It must match the official record.** People check the site against ECI, their voter slip and the news. A different spelling makes that harder.
- **Same rule as party names and the data:** facts come from the official source, never from guesses.

Place names are different: a place has a commonly used Kannada name (ಮೈಸೂರು), so it's shown, with the official English name next to it.

### Search in both scripts

Search finds a constituency by its English or Kannada name, its district or its Lok Sabha seat. "ಮೈಸೂರು", "Mysuru" and "Mysore" all work. Today's spellings also find ECI's older ones: "Kalaburagi" finds "Gulbarga Uttar" and "Mangaluru" finds "Mangalore". Seats whose own name matches come first.

### New words

| Word | Meaning |
|---|---|
| **i18n (internationalisation)** | Building a site so it can show more than one language. |
| **l10n (localisation)** | Adding one particular language (words, dates, months). |
| **Locale** | A language choice, like `en` (English) or `kn` (Kannada). |
| **Dictionary / translation file** | The list of every text on the site, by ID, for one language. |
| **lang attribute** | The HTML label that tells browsers and screen readers which language text is in. |
| **Script** | A writing system: Kannada script (ಕನ್ನಡ), Latin script (ABC). |
| **Text shaping** | Joining letters into the right shapes, like ಕ್ + ಷ → ಕ್ಷ. |
| **localStorage** | A small storage space in your own browser. Websites can read it, but it's never sent anywhere by itself. |
| **Native speaker** | Someone who grew up speaking the language: the best person to check a translation. |

## 23 December 2026: Compare and Insights

Two new pages:
- **Compare** (`/compare/sira/ron`): two constituencies side by side.
- **Insights** (`/insights`, in the header menu): five charts about who holds which seats.

### Comparison views

A comparison only helps if both sides are measured **the same way**:
- **Same rows, same order, same sources** for both constituencies: district, Lok Sabha seat, reserved category, current MLA, party, when they were elected, winning margin, runner-up and the ECI source.
- **Every comparison has its own link.** Choosing a constituency changes the address, so `/compare/sira/ron` can be shared, bookmarked and opened later.
- **Same safety rules as before.** Only the 224 known slugs are accepted, and a seat can't be compared with itself. Anything else gets a real "404 Not Found" and a friendly message that never repeats what was typed.
- **Too many pairs to build ahead.** There are 224 × 223 = 49,952 pairs. The build makes one per constituency; any other pair is made the first time someone opens it, then kept for the next visitor.
- **Phones vs computers.** On computers it's a real table with two columns. On phones the two constituencies are stacked, because two narrow columns would be hard to read.

### Charts from data, never typed by hand

Every number on the Insights page is **counted from the data files when the site is built** (`lib/insights.ts`). Nobody types "137 seats" anywhere. So:
- **A new by-election result** updates every chart by itself.
- **Totals are checked:** if seats by party, by district or by reserved category don't add up to **224** (and 28 for the Lok Sabha), the build stops with an error, so a wrong chart can never go live.
- **I checked it twice:** a separate script recounted everything straight from the raw files, and the numbers matched the page exactly.

### Accessible charts

A chart is a picture, and some people can't see pictures or tell colours apart. So:
- **Never colour alone.**
  - Every bar has its number written next to it, for example "137 of 224".
  - Every square has its party's label inside, for example "BJP".
  - A key under each chart spells every label out, for example "KRPP = Kalyana Rajya Pragathi Paksha".
- **A table version for every chart:** a "Table version" box that opens with a click or Enter, with proper column and row headings, so screen readers can read it cell by cell.
- **Real links:** every constituency in a chart is a link, so it works with a keyboard (Tab, Enter) and opens that seat on the map.
- **Voice control:** each square's hidden name starts with the label you can see ("BJP: Yelahanka (150), …"), so saying "click BJP" works. Lighthouse caught this mistake and I fixed it.
- **Charts are HTML, not images,** so text stays sharp when zoomed and works in Kannada too.

### Neutral wording

The site describes facts; it doesn't judge people or parties:
- **Titles say what's shown, nothing more:** "Closest contests in 2023", "Seats held now, by party", "By-elections since 2023".
- **No rankings of politicians:** no "best" or "worst", no "most popular", no winners or losers.
- **Margins are explained, not judged:** "the winner's votes minus the runner-up's votes".
- **Every party is drawn the same way:** same bar shapes, same label style, colours tested for colour blindness.

### Why we don't invent fields

People often expect **turnout** or **vote share** on pages like these. Our verified data doesn't have them for every seat yet, so:
- **They're not shown,** and the Compare page says why: "this site doesn't have verified figures for them".
- **No estimates or guesses.** One made-up number would make people doubt all the real ones.
- **If a value were missing,** the page would say "Not in our verified data" instead of filling the gap.

Same rule as always: every fact comes from an official source and shows where it came from.

### New words

| Word | Meaning |
|---|---|
| **Comparison view** | A page that shows two (or more) things side by side, measured the same way. |
| **Chart** | A picture of numbers: bars, squares or lines. |
| **Bar chart** | A chart where the length of each bar shows a number. |
| **Unit chart** | A chart where each square stands for one thing, here one constituency. |
| **Table alternative** | The same numbers as a chart, written as a table, for screen readers and anyone who prefers it. |
| **Winning margin** | The winner's votes minus the runner-up's votes. |
| **Turnout** | The share of registered voters who actually voted. Not shown here: no verified figures yet. |
| **Vote share** | The share of all votes a candidate or party got. Not shown here either, for the same reason. |
| **Neutral wording** | Describing facts without praising, blaming or ranking anyone. |

## 24 December 2026: The daily game, a polished site and the About page

### Daily seeded questions: the same 5 for everyone

"Over or Under" (`/play`) asks 5 questions a day, and everyone gets the same 5. No list of past or future questions is stored anywhere:
1. Take today's date **in India**, for example `2026-12-24`.
2. Turn it into a number. This number is called the **seed**.
3. Use the seed to "shuffle" the facts, and take 5 questions.

It's like shuffling a pack of cards in exactly the same way every time you start from the same seed. The same date gives the same shuffle; the next date gives a new one.

- **It only looks random.** This is called **pseudo-random**: it's really a recipe, so it always gives the same result. That's good for a game, but never for passwords or security codes, which must be impossible to predict.
- **One clock for everyone.** Using India's date means the questions change at the same moment for everybody, wherever they are.
- **Fair answers.** My first version had "No" as the answer far more often than "Yes", because most seats aren't reserved. Trying out a whole year of days showed the problem, so I balanced it.

### Sharing without personal data

The Share button copies only this:

```text
State Karnataka · Over or Under #2
🟩🟩🟥🟩🟩 4/5
https://state-karnataka.vercel.app/play
```

- There's no name, no location and no tracking code in the link.
- It gives no answers away, so friends can still play.
- The visitor decides where to paste it. The site never posts anything by itself.
- If a browser blocks copying, the text appears in a box to copy by hand.

### Local-only storage

The site saves just **two things**, both in the visitor's own browser (`localStorage`):

| What | Why |
|---|---|
| Language choice | To open the site in the same language next time |
| Answers in the daily game | To show today's score and count the streak |

- **They never reach a server.** I can't see them, and nobody can steal them from me, because I don't have them.
- **The downside:** a streak doesn't follow you to another phone, and clearing the browser's data removes it. For a small game, that's a fair price for privacy.
- **Data minimisation** is the security idea behind this: the safest data is data you never collect.

### Skeleton loading

A **skeleton** is a set of soft grey shapes shown while something loads: the map, election results, a new comparison or today's question.
- **It feels quicker,** because you can see what's coming.
- **Nothing jumps.** The shapes are about the size of the real content. A page that jumps while loading has a **layout shift**, and Lighthouse takes marks off for it.
- **Screen readers** hear "Loading election results…" instead of being told about grey boxes.
- **Less motion:** the gentle pulse, and the fade between pages, are off for people who ask their device for less motion.

### 404 pages

**404** is the code a website sends when an address doesn't exist.
- **Say it to people and to computers.** People see a friendly page with ways back (Home, Explore). Browsers and search engines get the real 404 code. A page that says "not found" but sends "200 OK" is called a **soft 404**, and it confuses search engines.
- **Never repeat the address that was typed.** Showing what someone typed is how some attacks (**cross-site scripting**) get into a page.
- **One page, two languages.** `app/global-not-found.tsx` holds English and Kannada, and a tiny script shows the right one.

### The About page: being open about how the site works

A site about elections has to earn trust, so the About page says:
- why it exists and its principles;
- where every piece of data comes from, its licence and what I changed;
- how the data is checked;
- what happens to visitors' information;
- who built it, and who it is **not** connected to (the disclaimer).

What I learned writing it:
- **Only claim what's true.** I checked each privacy sentence against the code. "No tracking" is true, but the hosting company (Vercel) and the map service (OpenFreeMap) still receive visitors' IP addresses, as with any website, so the page says so.
- **Use the right words.** Election Commission results are **public**, but that isn't the same as **openly licensed**, so I stopped calling them "open data".
- **Let the data fill in the facts.** The number of by-elections and the "last checked" month come from the data files, so they can't go out of date by accident.

### A separate contact email

Error reports go to **statekarnataka.contact@gmail.com**, not my personal address. An address on a public page gets collected by spammers, so a separate one:
- keeps my personal address off the website;
- keeps site messages in one place;
- can be changed or closed without affecting my own email.

**To keep it safe:** use a different password from my other accounts, turn on **two-step verification**, and be careful with links and attachments, because anyone can write to it. The address is set in one place, `lib/site.ts`.

### A bug worth remembering

Some names on the homepage map, like ಕೋಲಾರ and ಮೈಸೂರು, had broken letters. The small font packed inside the picture was missing two vowel marks. The names are now drawn as shapes from the complete font, and `npm run map:build` stops with an error if a letter is ever missing. **Lesson:** look closely at the real result, especially in scripts like Kannada, where letters join together.

### New words

| Word | Meaning |
|---|---|
| **Seed** | The starting number that decides how a "shuffle" comes out. |
| **Pseudo-random** | Looks random, but the same seed always gives the same result. |
| **Data minimisation** | Collecting as little information about people as possible. |
| **Skeleton** | Grey placeholder shapes shown while content loads. |
| **Layout shift** | Content jumping around while a page loads. |
| **404** | The code for "this address doesn't exist". |
| **Soft 404** | A "not found" page that wrongly sends the code for "all fine". |
| **Cross-site scripting (XSS)** | An attack that sneaks someone's code into a page others visit. |
| **Disclaimer** | A short statement of what something is not, or who it isn't connected to. |

## 24 December 2026: Security hardening

"Hardening" means closing the doors a site doesn't need and locking the ones it does. No single lock is perfect, so I use several: if one fails, another is still there. This is called **defence in depth**.

### Security headers: rules for the visitor's browser

A **header** is a short instruction sent along with a page. Visitors don't see it, but their browser follows it. My site sends 8 security headers with every page, all written in `lib/security-headers.ts`:

| Header | What it tells the browser |
|---|---|
| **Content-Security-Policy** (CSP) | Load scripts, pictures and styles only from the places on this list. |
| **Strict-Transport-Security** (HSTS) | Always use the encrypted address (`https`). |
| **X-Content-Type-Options** | Trust the file type I state. Don't guess that a file might be a script. |
| **X-Frame-Options** | Don't show my pages inside another website. |
| **Referrer-Policy** | When someone follows a link to another site, tell that site only which site they came from, not which page. |
| **Permissions-Policy** | Switch off the camera, microphone, location and other features I never use. |
| **Cross-Origin-Opener-Policy** (COOP) | Keep my window separate from windows opened by other sites. |
| **Cross-Origin-Resource-Policy** (CORP) | Don't let other sites build my files into their pages. (Link-preview pictures are the exception, because they are made to be shown elsewhere.) |

Two free scanners graded them in December 2026: **A** from securityheaders.com and **B+** from Mozilla's HTTP Observatory. The reason for the B+ is under "Accepted risks" below.

### Content-Security-Policy: a guest list

CSP works like a guest list at a door. Mine starts with "nobody" (`default-src 'none'`) and then adds only what the site really uses: its own files, and the map background from OpenFreeMap.

It's a second defence against **cross-site scripting (XSS)**. The first defence is never treating what someone types as code. If a mistake slips through anyway, the browser still refuses scripts from other sites.

### HSTS: always encrypted

`https` encrypts everything between the visitor and the site, so nobody on the same Wi-Fi can read or change it. HSTS makes the browser remember for two years to use only `https` for my site, even if someone types or clicks an `http` address.

### Clickjacking: invisible frames

In **clickjacking**, a bad site loads a real site in an invisible frame on top of its own page. You think you're clicking "Play video", but you're really clicking a button on the hidden site.

My site refuses to appear in any frame. Two headers say so: `frame-ancestors 'none'` in the CSP, and `X-Frame-Options: DENY` for older browsers.

### Supply-chain security: trusting other people's code

My site is built from packages that other people wrote, and those use more packages. That's the **supply chain**, like the ingredients in a meal. One bad ingredient can spoil everything, even if my own cooking is perfect. What I do:
- **Use few packages**, because each one is something to trust.
- **Lock exact versions.** `package-lock.json` records them, and `npm ci` installs exactly those.
- **Don't let packages run their own code** while GitHub installs them for the checks (`--ignore-scripts`).
- **Pin GitHub Actions** to an exact commit, because a version label can be moved to different code later.
- **Look for known problems** with `npm audit`.

**A lesson:** `npm audit` said "0 problems", but the notes for a newer Next.js listed security fixes I didn't have yet. A clean scan means "nothing found", not "nothing wrong".

### Dependabot: the update helper

Every week, Dependabot looks for newer versions of my packages and opens a pull request for each update. It also warns me about known security holes. It only suggests: I decide what to merge. Its TypeScript 7 update failed the checks, so GitHub blocked it, exactly as it should.

### CodeQL: a security scanner for my own code

`npm audit` and Dependabot look at other people's code. **CodeQL** reads *mine* and looks for patterns that often lead to security holes. It runs on every pull request to `main`, after every merge and every Monday.

Its first scan gave 9 alerts, mostly about how my scripts clean up text. I fixed them all, and then checked that the rebuilt data files were exactly the same as before.

### CI checks: a robot that tests every change

**CI** means "continuous integration": every time I push, a fresh computer at GitHub tests my change (`.github/workflows/checks.yml`). It checks the data, the code style, the build and the types.

It's useful because it starts from nothing. "It works on my computer" isn't enough. I also broke the data and a type on purpose, to prove that the checks really fail when they should.

### Protected main branch and pull requests

A **branch** is a separate copy of the code to work on. `main` is the one that goes live, so GitHub now protects it: nobody can push to it directly, delete it or rewrite its history. Not even me.

Every change follows the same path:
1. Make the change on a side branch and push it.
2. Open a **pull request**: "please take these changes into `main`".
3. The checks run. If a required one fails, merging is blocked.
4. **Review it:** read what changed, and try it out.
5. Merge. Vercel then puts it online.

**Being honest about reviews:** in a team, someone else reviews your pull request. I work alone, so I review my own. That still helps, because I see the whole change once more before it goes live, but a second person would be better.

### security.txt: where to report a problem

If someone finds a security hole, they need to know whom to tell. `security.txt` is a small file at a standard address, [`/.well-known/security.txt`](https://state-karnataka.vercel.app/.well-known/security.txt), with my contact address and a link to my security policy (`SECURITY.md`). The standard is called **RFC 9116**.

It has an expiry date, so nobody trusts an old address. **Mine expires on 24 December 2027. Renew it before then.**

### Threat modelling: thinking like an attacker

A **threat model** answers four questions:
1. **What am I protecting?** Correct election data, visitors' privacy, and a site people can trust.
2. **What could go wrong?** Changed data, a harmful package, XSS, a stolen account, fake copies of the site, or an honest mistake that spreads.
3. **What am I doing about it?** The controls in these notes.
4. **What is left?** The accepted risks below.

It stops me from adding security just because it sounds good: every control should answer a real threat. The full version is on the site's [Security & Data](https://state-karnataka.vercel.app/security) page.

### Two-factor authentication on all accounts

Good code doesn't help if someone steals my password. **Two-factor authentication (2FA)** asks for a second thing, such as a code from my phone or a passkey. It's now on for GitHub, Vercel, the contact inbox and my own email account.

**Why email matters so much:** "Forgot password?" links are sent there. Someone who can open my email may be able to get into my other accounts.

**Don't get locked out:** save the backup codes somewhere safe that isn't the email account itself.

### Accepted risks: what I chose not to fix

No site is perfectly safe. The honest thing is to write down what's left, and why:
- **Small scripts inside my own pages are allowed** (`'unsafe-inline'`). Next.js needs them, and blocking them would mean building every page again for every visit. This is why Mozilla gives B+ and not A. To make up for it, nothing visitors type is written into those pages, and a stricter rule switches on once a page has loaded.
- **I'm the only person** running the site, so nobody else checks my changes.
- **Checks can't catch every mistake.** A wrong name that looks right could still get through.
- **Anyone can copy the site**, because the code and data are public.
- **I depend on Vercel, GitHub and OpenFreeMap.** If they have a problem, so might I.
- **No outside expert has audited the site.**

An accepted risk isn't a forgotten one. I should look at this list again when the site changes.

### New words

| Word | Meaning |
|---|---|
| **Hardening** | Making something safer by removing or locking what isn't needed. |
| **Defence in depth** | Using several protections, so one failure isn't a disaster. |
| **Header** (web) | An instruction sent with a page that the browser follows. |
| **CSP** | The list of places a page may load things from. |
| **HSTS** | The rule that makes browsers use only `https`. |
| **Clickjacking** | Tricking people into clicking something hidden. |
| **Supply chain** | All the code by other people that my site is built from. |
| **CI** | Automatic tests that run on every change. |
| **Branch** | A separate copy of the code to work on. |
| **Pull request** | A request to take the changes from one branch into another. |
| **Threat model** | A list of what could go wrong and what I do about it. |
| **2FA** | Needing a second proof, not just a password, to sign in. |
| **Accepted risk** | A known risk I've decided to live with, and why. |

## What each tool is for

| Tool | What it does, in simple words |
|---|---|
| **Node.js** | Lets my computer run JavaScript (the language of websites) outside the browser. Website tools like Next.js need it. |
| **npm** | Comes with Node.js. An "app store" for code: it downloads ready-made building blocks for my website. |
| **Git** | A "save game" button for my code. It saves snapshots (called **commits**), so I can go back if I break something. |
| **Next.js** | A toolkit for building websites with React. It handles pages, speed and setup so I can focus on what the site shows. |
| **TypeScript** | JavaScript with a spell-checker: it catches mistakes before the site runs. |
| **MapLibre GL** | Draws the interactive map on the Explore page: zooming, dragging, layers and hover/tap. |
| **Tailwind CSS** | A quick way to style things using short labels like `text-4xl` (big text) or `font-bold` (bold text). |

## New words: repository, push, deploy

| Word | What it means, in simple words |
|---|---|
| **Repository** (or "repo") | A project folder that Git keeps track of, with all its saved snapshots. My laptop has one copy, and GitHub keeps another copy online. |
| **GitHub** | A website that stores repositories online, so my code is backed up and I can share it. |
| **Commit** | Saving a snapshot of my changes on my laptop, with a short message saying what I changed. |
| **Push** | Uploading my new commits from my laptop to GitHub. |
| **Deploy** | Putting my website on the internet so anyone can open it, not just me on `localhost`. |
| **Vercel** | A service that takes my code from GitHub, builds the website and puts it online. |

## How my live site updates itself

My GitHub repository is connected to Vercel, so **every change merged into `main` updates the live site automatically**:

1. I change a file on a side branch, for example `app/[lang]/page.tsx`, and check it on `http://localhost:3000`.
2. I **commit** (save a snapshot) and **push** the branch (upload it to GitHub).
3. I open a **pull request**, wait for the checks to pass, review it and **merge** it into `main`.
4. Vercel notices the change to `main`, builds the site again and puts the new version online.
5. After a few minutes, https://state-karnataka.vercel.app shows my change.

So I don't need to upload anything to Vercel myself. Pushing a side branch doesn't change the live site; merging does.

## Important files in my project

- `app/[lang]/page.tsx` → **my homepage**. Edit this to change what the page shows. (`[lang]` is the language: English or Kannada.)
- `app/[lang]/explore/page.tsx` → the **Explore page** (address `/explore`, or `/kn/explore` in Kannada), with the progress list.
- `app/[lang]/about/page.tsx` → the **About page** (address `/about`): why I built this, principles, data sources, who built it.
- `app/[lang]/layout.tsx` → **the frame around every page** (header, page, footer; also sets the browser tab title and the page language).
- `app/globals.css` → styles for the whole site, including my **brand colours** (`brand-red`, `brand-gold`, `cream`, `ink`).
- `components/` → my **reusable pieces**: header, links, footer, map and the "Why this exists" cards.
- `public/fonts/` → the Kannada font (Noto Sans Kannada), used for every Kannada letter on the site.
- `lib/i18n/` → the **language set-up**: `dictionaries/en.ts` and `dictionaries/kn.ts` hold every word on the site.
- `components/LanguageSwitch.tsx` → the "English | ಕನ್ನಡ" switch in the header.
- `data/kannada-names.json` → the Kannada names of all constituencies (needs review).
- `docs/i18n/` → the review lists: all site text side by side, and all place names.
- `proxy.ts` → gives unknown constituency and comparison links a real "404 Not Found".
- `app/[lang]/compare/` → the **Compare** pages; `components/CompareTable.tsx` draws the side-by-side table.
- `app/[lang]/insights/page.tsx` → the **Insights** page; `components/InsightsCharts.tsx` draws the charts and `lib/insights.ts` counts every number.
- `app/[lang]/play/page.tsx` → the **daily game**; `lib/game.ts` picks the questions from the date and `components/OverUnderGame.tsx` runs the game.
- `app/global-not-found.tsx` → the **"Page not found"** page for any unknown address, in both languages.
- `components/Skeleton.tsx` → the grey **loading placeholders**.
- `lib/site.ts` → the site address, the GitHub link and the public contact email.
- `lib/security-headers.ts` → the 8 **security headers**, each one explained.
- `app/[lang]/security/page.tsx` → the **Security & Data** page; its words are in `lib/i18n/dictionaries/security-en.ts` and `security-kn.ts`.
- `public/.well-known/security.txt` and `SECURITY.md` → how to report a security problem.
- `.github/` → the automatic checks, CodeQL and Dependabot settings.
- `public/data/` → the **map data**: districts, 224 assembly and 28 Lok Sabha constituencies, plus `README.md` with sources, licences and every change.
- `scripts/check-data.mjs` → the data check (`npm run check:data`).
- `components/ConstituencyMap.tsx` → the **interactive map** on the Explore page: layers, hover, click, zoom-to-fit, Reset view.
- `components/ConstituencyPanel.tsx` → the **details panel** (side panel on computers, bottom sheet on phones).
- `components/ConstituencySearch.tsx` → the keyboard-friendly **"Find a constituency"** search.
- `components/ExploreProgress.tsx` → the "Built so far" progress box.
- `app/[lang]/explore/layout.tsx` → the heading and map, shared by all Explore pages.
- `app/[lang]/explore/[slug]/page.tsx` → one page per constituency, e.g. `/explore/ron`.
- `app/[lang]/explore/[slug]/not-found.tsx` → the friendly "Constituency not found" message.
- `lib/constituencies.json` + `lib/constituencies.ts` → the list of 224 slugs and the helpers that look them up.
- `scripts/copy-maplibre-worker.mjs` → copies MapLibre's web worker into `public/maplibre/` (runs automatically).
- `scripts/build-karnataka-map.mjs` → turns the district data into the map pictures in `public/images/` (the Kannada names on the homepage map are drawn as shapes, see `public/fonts/README.md`).
- `package.json` → the list of building blocks and the commands like `npm run dev`.
- `node_modules` → the downloaded building blocks. Never edit it.

## Useful commands

```powershell
node --version   # which version of Node.js I have
npm --version    # which version of npm I have
git --version    # which version of Git I have
npm run dev      # start my website, then open http://localhost:3000
git add -A                          # pick all my changes to save
git commit -m "What I changed"      # save a snapshot
git switch -c my-change             # start a side branch (do this before committing)
git push -u origin my-change        # upload the branch to GitHub, then open a pull request there
npm run map:build                   # redraw the map after changing the map data
npm run check:data                  # check the map and election data files
npm run data:results                # rebuild all election data from the saved ECI files
npm run maplibre:worker             # copy MapLibre's worker (runs by itself before dev and build)
npm run data:index                  # rebuild the list of constituency web addresses (slugs)
npm run i18n:review                 # list all site text in English and Kannada side by side
npm run i18n:places                 # list all place names for checking (with Wikidata's spellings)
npm run data:wikidata-kannada       # download a fresh copy of Wikidata's Kannada names
```

These commands only work **inside the project folder**, `C:\state-karnataka`:

```powershell
cd C:\state-karnataka
```

## Lesson learned

`npm run dev` only works **inside the project folder** (the one with `package.json`).
Running it anywhere else gives an error like `ENOENT ... package.json`.
"ENOENT" just means "file not found".

## Project retrospective

A **retrospective** is a look back at a finished project: what worked, what didn't, and what to do next time. I wrote this on 25 December 2026, the day I published version 1.0.0.

### What I built

I started on 13 December 2026 with no coding experience. On the first day I installed the tools and put a page with one heading online. By 25 December, with Claude Code writing the code and explaining each step, it had become:

- a map of all **224 assembly** and **28 Lok Sabha** constituencies, each with its own link
- the current **MLA and MP** for every seat, with the margin, the runner-up and a link to the official source
- search by name, number, district or **PIN code**
- **Compare**, **Insights** and a daily game, **Over or Under**
- the whole site in **English and Kannada**, usable with a keyboard or a screen reader
- automatic checks, security headers, a protected `main` branch and a public [Security & Data](https://state-karnataka.vercel.app/security) page

### The biggest problems, and how they were solved

**1. Getting the official election data.** The Election Commission's (ECI's) 2023 report was on its older archive server, which refused every connection from my computer in the UK. It may only accept connections from India, but I couldn't confirm that. ECI's main results site did open, but the 2023 pages were no longer there.
- **Solution:** the Wayback Machine had saved copies of ECI's own 2023 results pages. We downloaded those, recorded each one's link, date and fingerprint, and compared the totals with a second ECI page.
- **Lesson:** official pages can disappear. Save the original and write down where it came from.

**2. By-elections.** The 2023 winner isn't always the MLA today. **Six seats** had a by-election afterwards, so using only the 2023 results would have shown the wrong MLA.
- **Solution:** we went through ECI's by-election rounds since 2023 and added the current MLA next to the 2023 result, which stays unchanged. The data check also fails if nobody has looked for new results in 6 months.
- **Lesson:** "who won?" and "who holds the seat now?" are two different questions.

**3. The project was in the wrong folder.** It began inside a temporary folder belonging to the app. That was risky, and the folder was so deep that some file names went past Windows' limit of 260 characters. Git stopped with `Filename too long`.
- **Solution:** first we switched on Git's long-path setting and shortened two file names. Then we moved the project to `C:\state-karnataka`. The move left out the hidden `.git` folder, which holds the history, so it was copied separately and every file was checked.
- **Lesson:** start in a short, permanent folder. Hidden folders matter too.

**4. Broken Kannada letters.** Kannada letters join and change shape, and not every tool can do that. Names like ಕೋಲಾರ and ಮೈಸೂರು were broken on the homepage map, because the cut-down font inside the picture was missing two vowel marks.
- **Solution:** the names are now drawn as shapes from the complete font. The interactive map and the link previews can't join Kannada letters properly, so their names stay in English.
- **Lesson:** an automatic check can pass while the words look wrong. Look closely, and ask someone who reads the language.

**5. Nine CodeQL alerts.** The first security scan of my own code found 9 problems, mostly in the scripts that clean up text from downloaded pages. None of them could be used to attack the live site.
- **Solution:** we fixed the code behind all 9 instead of dismissing the alerts, then rebuilt the data to prove it was exactly the same as before.
- **Lesson:** an alert is a question to look into, not a reason to panic.

**6. The deployment that didn't happen.** I pushed a new security header to GitHub, but the live site didn't change. There was no error, because Vercel had never started a deployment. We didn't find out why.
- **Solution:** I compared Vercel's list of deployments with GitHub's list of commits and saw that one was missing. An empty commit (one with no file changes) made Vercel start again.
- **Lesson:** "pushed" doesn't mean "live". Always check the live site.

### The key decisions, and why

| Decision | Why |
|---|---|
| **Official sources only** for election results | People need to be able to trust the results and check them. Every one links to its source. |
| **No invented data** | A gap is honest, but a guess can mislead. If a fact isn't in an official file, the site leaves it out. |
| **Honest PIN search** | PIN areas and constituencies don't share borders. The site says "likely", or "we can't tell", and links to ECI's voter search. |
| **Privacy by design** | A PIN code says roughly where someone lives. Searches stay in the visitor's browser, and there are no accounts, cookies or tracking. |
| **Neutrality** | The site is for every voter. It treats all parties the same way, doesn't rank politicians and never asks who anyone supports. |
| **Taking ECI's original files off GitHub** | ECI's terms say its content is its property. I kept the links and fingerprints, so anyone can still check the data. |
| **Leaving the Git history as it is** | Those files are still in older versions. Removing them would mean rewriting the project's whole history, so I chose not to. |
| **No video background** | The homepage uses a light map picture instead, so there is no large video to download. |
| **A separate contact email** | People can report mistakes without my personal address being on the site. |
| **No licence for my code yet** | I want to speak to Ali first. Until then, people can read the code but should ask before reusing it. |

### What I'd do differently next time

1. **Choose a short, permanent folder** on the first day.
2. **Find the data before designing the pages.** Check that the official source opens, what its terms say and what it leaves out.
3. **Read the terms before uploading** someone else's files. Removing them later doesn't take them out of the history.
4. **Use side branches, pull requests and automatic checks from the start.** I only added them near the end.
5. **Plan for two languages from the beginning.** Adding Kannada later meant changing every page.
6. **Ask a Kannada speaker early.** The Kannada text and place names still need that review.
7. **Check the live site after every push**, not just my own computer.

### Ideas for version 2

None of these is promised. Each needs an official source, or a good reason, before it's built.

- **A profile page for each MLA and MP**, using only official information.
- **Bengaluru ward councillors.** This needs official ward boundaries and results.
- **Turnout and vote share** from ECI's official **Form-20** results. The 2023 data came from counting-day pages, and those say the final figures come later in Form-20.
- **Faster Kannada pages.** On phones, they scored 77 to 85 out of 100 for speed in the launch check, and English scored 87 to 96.
- **My own footage of Karnataka**, shot on my Sony FX3. It would have to keep the pages fast and respect people who turn on "reduce motion".

### The biggest lesson

The hardest part wasn't the code. It was being sure that what the site says is true, and saying so when I'm not sure.
