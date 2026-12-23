// Every piece of English text on the site, by ID. The Kannada list (kn.ts) must
// have exactly the same IDs; TypeScript checks this.
//
// {name}-style placeholders are filled in by the site. **Bold** marks words that
// appear bold (usually the name of a button the text refers to).

const en = {
  nav: { label: "Main", home: "Home", explore: "Explore", about: "About" },
  lang: {
    label: "Language",
    en: "English",
    kn: "ಕನ್ನಡ",
    switchTo: { en: "Read this page in English", kn: "ಈ ಪುಟವನ್ನು ಕನ್ನಡದಲ್ಲಿ ಓದಿ" },
  },
  footer: {
    builtBy: "Built by {name}",
    districts: "District boundaries:",
    constituencies: "Assembly and Lok Sabha constituency boundaries:",
    modified: "(modified)",
    baseMap: "Base map:",
    dataFrom: ", data from",
    pincodes: "PIN codes:",
    allSources: "All data sources and licences",
  },
  meta: {
    siteDescription: "Find your MLA and MP — every Karnataka constituency, mapped.",
    tagline: "Democracy works better when you know who represents you.",
    explore: {
      title: "Explore",
      description: "An interactive map of all 224 Karnataka assembly constituencies. Click or tap one to see its details.",
    },
    lokSabha: {
      title: "Lok Sabha seats",
      description:
        "An interactive map of Karnataka's 28 Lok Sabha constituencies, coloured by each MP's party. Click or tap one to see its MP and the assembly constituencies inside it.",
    },
    about: {
      title: "About",
      description: "Why State Karnataka exists, the principles it follows, where its data comes from and who built it.",
    },
    ac: {
      title: "{name} ({number})",
      shareTitle: "{name} ({number}) · {district}",
      description:
        "{name} assembly constituency ({number}) in {district} district, part of the {lokSabha} Lok Sabha constituency, on the Karnataka constituency map.",
    },
    pc: {
      title: "{name} Lok Sabha ({number})",
      description:
        "{name} Lok Sabha constituency ({number}) in Karnataka: its MP and the {count} assembly constituencies inside it, on the Karnataka constituency map.",
    },
    notFound: { ac: "Constituency not found", pc: "Lok Sabha constituency not found" },
  },
  home: {
    headingFirst: "Namma",
    headingSecond: "Karnataka",
    cta: "Explore the map",
    mapAlt: "Map of Karnataka's 31 districts, with most of their names in Kannada",
  },
  why: {
    heading: "Why this exists",
    areaTitle: "Find your area",
    areaText: "All 224 assembly constituencies and 28 Lok Sabha seats on one interactive map.",
    repsTitle: "Know your representatives",
    repsText: "See your MLA and MP, their party, and how close the election was.",
    factsTitle: "Trust the facts",
    factsText: "Official Election Commission data, with the source and date on every result. No opinions, no party bias.",
  },
  explore: {
    heading: "Explore",
    subheading: "Karnataka's 224 assembly and 28 Lok Sabha constituencies",
    help:
      "Press **Open the interactive map**, then click or tap a constituency, or search for it above the map, to see its details. Using a keyboard? Tab to the search, use the arrow keys and Enter to open a constituency, and Escape to close it. Use the **Assembly | Lok Sabha** switch to change maps (arrow keys move between the two). Share any constituency's link from the address bar. Zoom in to see all the names, and press **Reset view** to see the whole state again. Boundaries are simplified and for illustration only.",
  },
  view: {
    label: "Map view",
    assembly: "Assembly",
    assemblyCount: "224 MLAs",
    lokSabha: "Lok Sabha",
    lokSabhaCount: "28 MPs",
    announceAssembly: "Showing the assembly map: 224 constituencies, coloured by each MLA's party.",
    announceLokSabha: "Showing the Lok Sabha map: 28 constituencies, coloured by each MP's party.",
  },
  legend: {
    heading: "Seats held now",
    mlas: "{n} MLAs",
    mps: "{n} MPs",
    coloursOff: "Colours off",
    coloursOn: "Colours on",
    toggleHint: "(party colours on the map and in the details)",
    loading: "Loading party seats…",
    seat: "seat",
    seats: "seats",
    note: "Colours show the current representative's party. Source: Election Commission of India.",
  },
  map: {
    region: "Constituency map",
    open: "Open the interactive map",
    openHint: "Zoom, drag and tap any of the 224 constituencies. Or use the search above.",
    loading: "Loading the map…",
    error: "Sorry, the map could not be loaded. Please try again later.",
    canvasLabel:
      "Map of Karnataka's assembly constituencies. Arrow keys move the map, plus and minus zoom. To choose a constituency with the keyboard, use the Find a constituency search above the map.",
    reset: "Reset view",
    resetTitle: "Reset view: show all of Karnataka",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    attributionToggle: "Toggle attribution",
    hoverPc: "{name} Lok Sabha ({number})",
    closed: "Details for {name} closed.",
    closedPc: "Details for {name} Lok Sabha closed.",
    attributionAc: "Constituencies:",
    attributionPc: "Lok Sabha seats: built from",
    attributionModified: "modified",
  },
  search: {
    label: "Find a constituency",
    placeholder: "Name, number, district or PIN code, e.g. Ron, 162, 560001",
    hint: "Type a constituency name, number or district, or a 6-digit PIN code. Or press the down arrow to browse all 224 constituencies. Press Enter to open one.",
    listLabel: "Matching constituencies",
    currentlyOpen: "(currently open)",
    foundOne: "{n} constituency found",
    foundMany: "{n} constituencies found",
    noneFound: "No constituencies found",
    noMatch: "No constituency matches that search.",
  },
  pin: {
    box: "PIN code search",
    keepTyping: "PIN codes have 6 digits. Keep typing…",
    tooLong: "That's too many digits. A PIN code has exactly 6, for example 560001.",
    mixed: "A PIN code is 6 digits only, for example 560001. To search by name, type letters only.",
    loadError: "The PIN code list could not be loaded. Please check your connection and try again.",
    loading: "Looking up the PIN code…",
    notKarnataka: "PIN {pin} isn't in India Post's list of Karnataka post offices.",
    range: "Karnataka PIN codes run from {first} to {last}.",
    checkNumber: "Please check the number.",
    noLocationOne:
      "PIN {pin} is in {district}, but its 1 post office has no reliable location, so we can't tell its constituency.",
    noLocationMany:
      "PIN {pin} is in {district}, but none of its {n} post offices have a reliable location, so we can't tell its constituency.",
    one: "PIN {pin} is most likely in {name} ({number}). It's open on the map.",
    several: "PIN {pin} covers parts of these constituencies:",
    severalCount: "{n} constituencies, listed below the search box.",
    mla: "MLA: {name} ({party})",
    offices: "{n} of {total} post offices",
    eciNote:
      "PIN codes don't follow constituency borders exactly. To confirm your constituency, use the Election Commission's {link}.",
    eciLink: "official voter search",
    eciLinkHint: "(electoralsearch.eci.gov.in, opens in a new tab)",
    credit:
      "PIN data: {source} on data.gov.in (updated {date}), under the {licence}. Searches stay in your browser and aren't saved.",
  },
  common: { newTab: "(opens in a new tab)" },
  panel: {
    acEyebrow: "Assembly constituency {number}",
    pcEyebrow: "Lok Sabha constituency {number}",
    officialName: "Official name (ECI): {name}",
    close: "Close details for {name}",
    closeTitle: "Close (Esc)",
    hint: "Constituency details. Press Escape or the close button to go back to the map.",
    district: "District",
    lokSabha: "Lok Sabha constituency",
    reserved: "Reserved category",
    general: "General",
    sc: "SC (Scheduled Castes)",
    st: "ST (Scheduled Tribes)",
    acCount: "Assembly constituencies",
    acListHeading: "Assembly constituencies in {name}",
  },
  results: {
    yourMla: "Your MLA",
    yourMp: "Your MP",
    mpPlace: "Lok Sabha {number}. {name}",
    elected: "Elected {month} {year}",
    byElection: "Won by-election, {month} {year}",
    margin: "Margin: {n} votes",
    runnerUp: "Runner-up: {name} ({party})",
    source: "Source:",
    eci: "Election Commission of India",
    archived: "(archived page)",
    excel: "(Excel file)",
    dataAsOf: "Data as of {date}",
    checked: "Checked: {month} {year}",
    loading: "Loading election results…",
    error: "The election results could not be loaded. Please check your connection and reload the page.",
    mistake: "Spotted a mistake?",
    report: "Report an error",
    reportHint: "(on GitHub, opens in a new tab)",
    months: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
  },
  progress: {
    badge: "Built so far",
    intro: "The maps, party colours, MLA and MP details, PIN code search and Kannada are all here.",
    heading: "Progress · {done} of {total} done",
    barLabel: "Build progress",
    done: "(done)",
    inProgress: "(in progress)",
    website: "Website set up and live",
    districts: "Karnataka district map",
    boundaries: "Constituency boundaries",
    data: "MLA and MP data (Election Commission of India)",
    colours: "Party colours on the map",
    lokSabha: "Lok Sabha map",
    pin: "Search by PIN code",
    kannada: "Kannada and English",
  },
  notFound: {
    acHeading: "Constituency not found",
    acText:
      "That link doesn’t match any of Karnataka’s 224 assembly constituencies. It may have a typo, or the link may be out of date. You can pick a constituency on the map below.",
    acBack: "Back to the full map",
    pcHeading: "Lok Sabha constituency not found",
    pcText:
      "That link doesn’t match any of Karnataka’s 28 Lok Sabha constituencies. It may have a typo, or the link may be out of date. You can pick a seat on the map below.",
    pcBack: "Back to the Lok Sabha map",
  },
  about: {
    headingBefore: "About",
    headingAfter: "",
    whyHeading: "Why I built this",
    whyLead: "Democracy works better when people know who represents them.",
    whyText:
      "This site makes it easy for anyone in Karnataka to find their constituency, MLA and MP in one place, in English and Kannada.",
    principlesHeading: "Our principles",
    nonPartisanTitle: "Non-partisan",
    nonPartisanText: "Every party is treated the same.",
    verifiedTitle: "Verified data",
    verifiedText: "Official sources, with dates.",
    privacyTitle: "Privacy first",
    privacyText: "No tracking, no personal data collected.",
    sourcesHeading: "Data sources",
    sourcesIntro:
      "Everything on this site comes from open data. Here is where each piece comes from, and the licence that lets us use it.",
    sourceLabel: "Source:",
    licenceLabel: "Licence:",
    changesLabel: "What we changed:",
    creditLabel: "Credit:",
    sources: {
      districts: {
        title: "District boundaries",
        what: "Karnataka's 31 districts",
        source: "© OpenStreetMap contributors",
        licence: "Open Database License (ODbL) 1.0",
        changes: "Simplified the shapes and checked the Kannada names by hand.",
      },
      assembly: {
        title: "Assembly constituency boundaries",
        what: "All 224 constituencies, 2008 delimitation",
        source: "DataMeet India community",
        licence: "Creative Commons Attribution 2.5 India (CC BY 2.5 IN)",
        changes: "Kept only Karnataka, simplified the shapes, tidied names and added current districts.",
      },
      lokSabha: {
        title: "Lok Sabha constituency boundaries",
        what: "All 28 constituencies, 2008 delimitation",
        source: "Built from DataMeet's assembly constituency data",
        licence: "Creative Commons Attribution 2.5 India (CC BY 2.5 IN)",
        changes: "Joined the 8 assembly constituencies that make up each Lok Sabha seat.",
      },
      baseMap: {
        title: "Base map",
        what: "Roads, towns and coastline behind the Explore map",
        source: "OpenFreeMap © OpenMapTiles, data © OpenStreetMap contributors",
        licence: "Free to use, no key or cookies; map data under the ODbL",
        changes:
          "Nothing. Map tiles load from OpenFreeMap's servers, which say they keep no IP addresses in their access logs.",
      },
      pin: {
        title: "PIN codes and post offices",
        what:
          "Karnataka's post offices and their PIN codes, for the PIN code search. Searches happen in your browser and are never sent, saved or tracked.",
        source: "India Post (Department of Posts), All India Pincode Directory, on data.gov.in",
        licence: "Government Open Data License – India (GODL)",
        changes:
          "Kept only Karnataka's post offices, exactly as India Post lists them. Matched each office's location to a constituency, using it only if it lies in (or within 10 km of) the district India Post gives for that office; nothing is guessed.",
      },
      results: {
        title: "Election results",
        what: "Current MLAs (2023 election and later by-elections) and MPs (2024 election)",
        source: "Election Commission of India",
        licence: "Official public results, credited to ECI and linked to its source; see ECI's terms",
        changes:
          "Copied only names, parties, votes and margins, and checked them against a second ECI source. Every result shows its source and date.",
      },
      kannadaNames: {
        title: "Kannada constituency names",
        what: "The Kannada names of the 224 assembly and 28 Lok Sabha constituencies, shown on Kannada pages",
        source: "Written for this site, not official (needs review)",
        licence: "Part of this site's open data",
        changes:
          "No official Kannada list could be downloaded, so these were written for this site and compared with Wikidata (CC0). The official English name (ECI) is always shown next to them. People's names are never translated.",
      },
    },
    boundariesNote:
      "Boundaries are simplified and for illustration only. They are not an official or legal map. You can {link} and read exactly how they were made.",
    boundariesLink: "download our data files",
    whoHeading: "Who built this",
    whoText:
      "Built by {name}, an MSc Cyber Security student at the University of Surrey, using Next.js and Claude Code, with security designed in from the start.",
    code: "View the code on GitHub",
    disclaimerHeading: "Disclaimer",
    disclaimerText:
      "An independent, non-partisan learning project. Not affiliated with the Election Commission of India, any political party, or State (state.com).",
  },
};

// The shape every language's list must have: the same IDs, all text
type Strings<T> = { [K in keyof T]: T[K] extends string ? string : T[K] extends readonly string[] ? string[] : Strings<T[K]> };
export type Dictionary = Strings<typeof en>;

export default en satisfies Dictionary as Dictionary;
