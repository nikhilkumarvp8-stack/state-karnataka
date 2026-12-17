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

## What each tool is for

| Tool | What it does, in simple words |
|---|---|
| **Node.js** | Lets my computer run JavaScript (the language of websites) outside the browser. Website tools like Next.js need it. |
| **npm** | Comes with Node.js. An "app store" for code: it downloads ready-made building blocks for my website. |
| **Git** | A "save game" button for my code. It saves snapshots (called **commits**), so I can go back if I break something. |
| **Next.js** | A toolkit for building websites with React. It handles pages, speed and setup so I can focus on what the site shows. |
| **TypeScript** | JavaScript with a spell-checker: it catches mistakes before the site runs. |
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

My GitHub repository is connected to Vercel, so **every push to GitHub updates the live site automatically**:

1. I change a file (for example `app/page.tsx`).
2. I **commit** (save a snapshot) and **push** (upload it to GitHub).
3. Vercel notices the new push, builds the site again and puts the new version online.
4. After a minute or two, https://state-karnataka.vercel.app shows my change.

So I don't need to upload anything to Vercel myself. Pushing to GitHub is enough.
Careful: anything I push goes live for everyone, so I check my site on `http://localhost:3000` first.

## Important files in my project

- `app/page.tsx` → **my homepage**. Edit this to change what the page shows.
- `app/explore/page.tsx` → the **Explore page** (address `/explore`), with the progress list.
- `app/about/page.tsx` → the **About page** (address `/about`): why I built this, principles, data sources, who built it.
- `app/layout.tsx` → **the frame around every page** (header, page, footer; also sets the browser tab title).
- `app/globals.css` → styles for the whole site, including my **brand colours** (`brand-red`, `brand-gold`, `cream`, `ink`).
- `components/` → my **reusable pieces**: header, links, footer, map and the "Why this exists" cards.
- `lib/fonts.ts` → the Kannada font, shared by the map and the homepage.
- `public/data/` → the **map data** file and its licence note.
- `scripts/build-karnataka-map.mjs` → turns the map data into the SVG drawing.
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
git push                            # upload to GitHub (this also updates the live site)
npm run map:build                   # redraw the map after changing the map data
```

These commands only work **inside the project folder**.

## Lesson learned

`npm run dev` only works **inside the project folder** (the one with `package.json`).
Running it anywhere else gives an error like `ENOENT ... package.json`.
"ENOENT" just means "file not found".
