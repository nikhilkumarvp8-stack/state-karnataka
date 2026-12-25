# English and Kannada, side by side

Every piece of text on the site, in both languages. Made by `npm run i18n:review`
from the word lists in `lib/i18n/dictionaries`, so it always matches the site.

How to read it:

- `{name}` and similar are blanks the site fills in (a name, a number, a link).
- `**words**` are shown in bold.
- Names from official data (constituencies, people, parties, post offices) stay in
  English, as the Election Commission and India Post write them.
- *(empty)* means that part is left out in this language (for word order).
- Not in this list: the preview pictures shown when a link is shared stay in English,
  because the tool that draws them can't join Kannada letters correctly yet.

491 pieces of text.

## nav

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `nav.skip` | Skip to content | ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ |
| `nav.label` | Main | ಮುಖ್ಯ ಮೆನು |
| `nav.home` | Home | ಮುಖಪುಟ |
| `nav.explore` | Explore | ಅನ್ವೇಷಿಸಿ |
| `nav.about` | About | ಕುರಿತು |
| `nav.insights` | Insights | ಒಳನೋಟಗಳು |
| `nav.play` | Play | ಆಟ |

## lang

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `lang.label` | Language | ಭಾಷೆ |
| `lang.en` | English | English |
| `lang.kn` | ಕನ್ನಡ | ಕನ್ನಡ |
| `lang.switchTo.en` | Read this page in English | Read this page in English |
| `lang.switchTo.kn` | ಈ ಪುಟವನ್ನು ಕನ್ನಡದಲ್ಲಿ ಓದಿ | ಈ ಪುಟವನ್ನು ಕನ್ನಡದಲ್ಲಿ ಓದಿ |

## footer

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `footer.builtBy` | Built by {name} | {name} ಅವರಿಂದ ನಿರ್ಮಿತ |
| `footer.districts` | District boundaries: | ಜಿಲ್ಲಾ ಗಡಿಗಳು: |
| `footer.constituencies` | Assembly and Lok Sabha constituency boundaries: | ವಿಧಾನಸಭಾ ಮತ್ತು ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳ ಗಡಿಗಳು: |
| `footer.modified` | (modified) | (ಬದಲಾಯಿಸಲಾಗಿದೆ) |
| `footer.baseMap` | Base map: | ಹಿನ್ನೆಲೆ ನಕ್ಷೆ: |
| `footer.dataFrom` | , data from | , ದತ್ತಾಂಶ: |
| `footer.pincodes` | PIN codes: | ಪಿನ್ ಕೋಡ್‌ಗಳು: |
| `footer.allSources` | All data sources and licences | ಎಲ್ಲಾ ದತ್ತಾಂಶ ಮೂಲಗಳು ಮತ್ತು ಪರವಾನಗಿಗಳು |
| `footer.security` | Security & Data | ಭದ್ರತೆ ಮತ್ತು ದತ್ತಾಂಶ |

## meta

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `meta.siteDescription` | Find your MLA and MP — every Karnataka constituency, mapped. | ನಿಮ್ಮ ಶಾಸಕರು ಮತ್ತು ಸಂಸದರನ್ನು ಹುಡುಕಿ — ಕರ್ನಾಟಕದ ಪ್ರತಿಯೊಂದು ಕ್ಷೇತ್ರ, ನಕ್ಷೆಯಲ್ಲಿ. |
| `meta.tagline` | Democracy works better when you know who represents you. | ನಮ್ಮನ್ನು ಯಾರು ಪ್ರತಿನಿಧಿಸುತ್ತಾರೆ ಎಂದು ತಿಳಿದಾಗ ಪ್ರಜಾಪ್ರಭುತ್ವ ಇನ್ನಷ್ಟು ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. |
| `meta.explore.title` | Explore | ಅನ್ವೇಷಿಸಿ |
| `meta.explore.description` | An interactive map of all 224 Karnataka assembly constituencies. Click or tap one to see its details. | ಕರ್ನಾಟಕದ ಎಲ್ಲಾ 224 ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳ ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ. ವಿವರಗಳನ್ನು ನೋಡಲು ಯಾವುದೇ ಕ್ಷೇತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡಿ. |
| `meta.lokSabha.title` | Lok Sabha seats | ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳು |
| `meta.lokSabha.description` | An interactive map of Karnataka's 28 Lok Sabha constituencies, coloured by each MP's party. Click or tap one to see its MP and the assembly constituencies inside it. | ಕರ್ನಾಟಕದ 28 ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳ ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ, ಪ್ರತಿ ಸಂಸದರ ಪಕ್ಷದ ಬಣ್ಣದಲ್ಲಿ. ಅದರ ಸಂಸದರು ಮತ್ತು ಅದರೊಳಗಿನ ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳನ್ನು ನೋಡಲು ಕ್ಲಿಕ್ ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡಿ. |
| `meta.about.title` | About | ಕುರಿತು |
| `meta.about.description` | Why State Karnataka exists, the principles it follows, where its data comes from and who built it. | State Karnataka ಏಕೆ ಇದೆ, ಅದು ಅನುಸರಿಸುವ ತತ್ವಗಳು, ಅದರ ದತ್ತಾಂಶ ಎಲ್ಲಿಂದ ಬರುತ್ತದೆ ಮತ್ತು ಇದನ್ನು ಯಾರು ನಿರ್ಮಿಸಿದರು. |
| `meta.ac.title` | {name} ({number}) | {name} ({number}) |
| `meta.ac.shareTitle` | {name} ({number}) · {district} | {name} ({number}) · {district} |
| `meta.ac.description` | {name} assembly constituency ({number}) in {district} district, part of the {lokSabha} Lok Sabha constituency, on the Karnataka constituency map. | {name} ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರ ({number}), {district} ಜಿಲ್ಲೆ, {lokSabha} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರದ ಭಾಗ — ಕರ್ನಾಟಕ ಕ್ಷೇತ್ರ ನಕ್ಷೆಯಲ್ಲಿ. |
| `meta.pc.title` | {name} Lok Sabha ({number}) | {name} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರ ({number}) |
| `meta.pc.description` | {name} Lok Sabha constituency ({number}) in Karnataka: its MP and the {count} assembly constituencies inside it, on the Karnataka constituency map. | ಕರ್ನಾಟಕದ {name} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರ ({number}): ಅದರ ಸಂಸದರು ಮತ್ತು ಅದರೊಳಗಿನ {count} ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳು, ಕರ್ನಾಟಕ ಕ್ಷೇತ್ರ ನಕ್ಷೆಯಲ್ಲಿ. |
| `meta.notFound.ac` | Constituency not found | ಕ್ಷೇತ್ರ ಸಿಗಲಿಲ್ಲ |
| `meta.notFound.pc` | Lok Sabha constituency not found | ಲೋಕಸಭಾ ಕ್ಷೇತ್ರ ಸಿಗಲಿಲ್ಲ |

## home

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `home.headingFirst` | Namma | ನಮ್ಮ |
| `home.headingSecond` | Karnataka | ಕರ್ನಾಟಕ |
| `home.cta` | Explore the map | ನಕ್ಷೆ ನೋಡಿ |
| `home.mapAlt` | Map of Karnataka's 31 districts, with most of their names in Kannada | ಕರ್ನಾಟಕದ 31 ಜಿಲ್ಲೆಗಳ ನಕ್ಷೆ, ಹೆಚ್ಚಿನ ಜಿಲ್ಲೆಗಳ ಹೆಸರುಗಳು ಕನ್ನಡದಲ್ಲಿ |

## why

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `why.heading` | Why this exists | ಈ ತಾಣ ಏಕೆ? |
| `why.areaTitle` | Find your area | ನಿಮ್ಮ ಪ್ರದೇಶವನ್ನು ಹುಡುಕಿ |
| `why.areaText` | All 224 assembly constituencies and 28 Lok Sabha seats on one interactive map. | ಎಲ್ಲಾ 224 ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳು ಮತ್ತು 28 ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳು ಒಂದೇ ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆಯಲ್ಲಿ. |
| `why.repsTitle` | Know your representatives | ನಿಮ್ಮ ಪ್ರತಿನಿಧಿಗಳನ್ನು ತಿಳಿಯಿರಿ |
| `why.repsText` | See your MLA and MP, their party, and how close the election was. | ನಿಮ್ಮ ಶಾಸಕರು ಮತ್ತು ಸಂಸದರು, ಅವರ ಪಕ್ಷ ಮತ್ತು ಚುನಾವಣೆಯಲ್ಲಿ ಗೆಲುವಿನ ಅಂತರ ಎಷ್ಟಿತ್ತು ಎಂಬುದನ್ನು ನೋಡಿ. |
| `why.factsTitle` | Trust the facts | ನಂಬಲರ್ಹ ಮಾಹಿತಿ |
| `why.factsText` | Official Election Commission data, with the source and date on every result. No opinions, no party bias. | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದ ಅಧಿಕೃತ ದತ್ತಾಂಶ, ಪ್ರತಿ ಫಲಿತಾಂಶದೊಂದಿಗೆ ಮೂಲ ಮತ್ತು ದಿನಾಂಕ. ಅಭಿಪ್ರಾಯಗಳಿಲ್ಲ, ಯಾವುದೇ ಪಕ್ಷಪಾತವಿಲ್ಲ. |
| `why.statsLabel` | The site in numbers | ಸಂಖ್ಯೆಗಳಲ್ಲಿ ಈ ತಾಣ |
| `why.statAssembly` | assembly constituencies | ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳು |
| `why.statLokSabha` | Lok Sabha seats | ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳು |
| `why.statDistricts` | districts | ಜಿಲ್ಲೆಗಳು |
| `why.statSource` | Election Commission of India: the source of every result | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ: ಪ್ರತಿ ಫಲಿತಾಂಶದ ಮೂಲ |
| `why.gameText` | 5 quick questions about Karnataka's constituencies. The same 5 for everyone, new every day. | ಕರ್ನಾಟಕದ ಕ್ಷೇತ್ರಗಳ ಕುರಿತು 5 ಪುಟ್ಟ ಪ್ರಶ್ನೆಗಳು. ಎಲ್ಲರಿಗೂ ಅದೇ 5, ಪ್ರತಿ ದಿನ ಹೊಸವು. |

## explore

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `explore.heading` | Explore | ಅನ್ವೇಷಿಸಿ |
| `explore.subheading` | Karnataka's 224 assembly and 28 Lok Sabha constituencies | ಕರ್ನಾಟಕದ 224 ವಿಧಾನಸಭಾ ಮತ್ತು 28 ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳು |
| `explore.help` | Press **Open the interactive map**, then click or tap a constituency, or search for it above the map, to see its details. Using a keyboard? Tab to the search, use the arrow keys and Enter to open a constituency, and Escape to close it. Use the **Assembly \| Lok Sabha** switch to change maps (arrow keys move between the two). Share any constituency's link from the address bar. Zoom in to see all the names, and press **Reset view** to see the whole state again. Boundaries are simplified and for illustration only. | **ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ ತೆರೆಯಿರಿ** ಒತ್ತಿ, ನಂತರ ವಿವರಗಳನ್ನು ನೋಡಲು ಒಂದು ಕ್ಷೇತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡಿ, ಅಥವಾ ನಕ್ಷೆಯ ಮೇಲಿರುವ ಹುಡುಕಾಟದಲ್ಲಿ ಹುಡುಕಿ. ಕೀಬೋರ್ಡ್ ಬಳಸುತ್ತಿದ್ದೀರಾ? Tab ಒತ್ತಿ ಹುಡುಕಾಟಕ್ಕೆ ಹೋಗಿ, ಬಾಣದ ಕೀಗಳು ಮತ್ತು Enter ಬಳಸಿ ಕ್ಷೇತ್ರ ತೆರೆಯಿರಿ, Escape ಒತ್ತಿ ಮುಚ್ಚಿ. ನಕ್ಷೆ ಬದಲಾಯಿಸಲು **ವಿಧಾನಸಭೆ \| ಲೋಕಸಭೆ** ಆಯ್ಕೆ ಬಳಸಿ (ಬಾಣದ ಕೀಗಳಿಂದ ಎರಡರ ನಡುವೆ ಬದಲಾಯಿಸಬಹುದು). ಯಾವುದೇ ಕ್ಷೇತ್ರದ ಲಿಂಕ್ ಅನ್ನು ವಿಳಾಸ ಪಟ್ಟಿಯಿಂದ ಹಂಚಿಕೊಳ್ಳಿ. ಎಲ್ಲಾ ಹೆಸರುಗಳನ್ನು ನೋಡಲು ಝೂಮ್ ಮಾಡಿ, ಇಡೀ ರಾಜ್ಯವನ್ನು ಮತ್ತೆ ನೋಡಲು **ಪೂರ್ಣ ನೋಟ** ಒತ್ತಿ. ಗಡಿಗಳನ್ನು ಸರಳಗೊಳಿಸಲಾಗಿದೆ ಮತ್ತು ಕೇವಲ ಉದಾಹರಣೆಗಾಗಿ ತೋರಿಸಲಾಗಿದೆ. |

## view

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `view.label` | Map view | ನಕ್ಷೆಯ ನೋಟ |
| `view.assembly` | Assembly | ವಿಧಾನಸಭೆ |
| `view.assemblyCount` | 224 MLAs | 224 ಶಾಸಕರು |
| `view.lokSabha` | Lok Sabha | ಲೋಕಸಭೆ |
| `view.lokSabhaCount` | 28 MPs | 28 ಸಂಸದರು |
| `view.announceAssembly` | Showing the assembly map: 224 constituencies, coloured by each MLA's party. | ವಿಧಾನಸಭಾ ನಕ್ಷೆ ತೋರಿಸಲಾಗುತ್ತಿದೆ: 224 ಕ್ಷೇತ್ರಗಳು, ಪ್ರತಿ ಶಾಸಕರ ಪಕ್ಷದ ಬಣ್ಣದಲ್ಲಿ. |
| `view.announceLokSabha` | Showing the Lok Sabha map: 28 constituencies, coloured by each MP's party. | ಲೋಕಸಭಾ ನಕ್ಷೆ ತೋರಿಸಲಾಗುತ್ತಿದೆ: 28 ಕ್ಷೇತ್ರಗಳು, ಪ್ರತಿ ಸಂಸದರ ಪಕ್ಷದ ಬಣ್ಣದಲ್ಲಿ. |

## legend

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `legend.heading` | Seats held now | ಈಗಿನ ಸ್ಥಾನಗಳು |
| `legend.mlas` | {n} MLAs | {n} ಶಾಸಕರು |
| `legend.mps` | {n} MPs | {n} ಸಂಸದರು |
| `legend.coloursOff` | Colours off | ಬಣ್ಣ ಆಫ್ |
| `legend.coloursOn` | Colours on | ಬಣ್ಣ ಆನ್ |
| `legend.toggleHint` | (party colours on the map and in the details) | (ನಕ್ಷೆ ಮತ್ತು ವಿವರಗಳಲ್ಲಿ ಪಕ್ಷಗಳ ಬಣ್ಣಗಳು) |
| `legend.loading` | Loading party seats… | ಪಕ್ಷಗಳ ಸ್ಥಾನಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ… |
| `legend.seat` | seat | ಸ್ಥಾನ |
| `legend.seats` | seats | ಸ್ಥಾನಗಳು |
| `legend.note` | Colours show the current representative's party. Source: Election Commission of India. | ಬಣ್ಣಗಳು ಈಗಿನ ಪ್ರತಿನಿಧಿಯ ಪಕ್ಷವನ್ನು ತೋರಿಸುತ್ತವೆ. ಮೂಲ: ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ. |

## map

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `map.region` | Constituency map | ಕ್ಷೇತ್ರ ನಕ್ಷೆ |
| `map.open` | Open the interactive map | ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆ ತೆರೆಯಿರಿ |
| `map.openHint` | Zoom, drag and tap any of the 224 constituencies. Or use the search above. | 224 ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಯಾವುದನ್ನಾದರೂ ಝೂಮ್ ಮಾಡಿ, ಸರಿಸಿ ಮತ್ತು ಟ್ಯಾಪ್ ಮಾಡಿ. ಅಥವಾ ಮೇಲಿನ ಹುಡುಕಾಟ ಬಳಸಿ. |
| `map.loading` | Loading the map… | ನಕ್ಷೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ… |
| `map.error` | Sorry, the map could not be loaded. Please try again later. | ಕ್ಷಮಿಸಿ, ನಕ್ಷೆಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. |
| `map.canvasLabel` | Map of Karnataka's assembly constituencies. Arrow keys move the map, plus and minus zoom. To choose a constituency with the keyboard, use the Find a constituency search above the map. | ಕರ್ನಾಟಕದ ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳ ನಕ್ಷೆ. ಬಾಣದ ಕೀಗಳು ನಕ್ಷೆಯನ್ನು ಸರಿಸುತ್ತವೆ, ಪ್ಲಸ್ ಮತ್ತು ಮೈನಸ್ ಝೂಮ್ ಮಾಡುತ್ತವೆ. ಕೀಬೋರ್ಡ್‌ನಿಂದ ಕ್ಷೇತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ನಕ್ಷೆಯ ಮೇಲಿರುವ 'ಕ್ಷೇತ್ರ ಹುಡುಕಿ' ಹುಡುಕಾಟ ಬಳಸಿ. |
| `map.reset` | Reset view | ಪೂರ್ಣ ನೋಟ |
| `map.resetTitle` | Reset view: show all of Karnataka | ಪೂರ್ಣ ನೋಟ: ಇಡೀ ಕರ್ನಾಟಕವನ್ನು ತೋರಿಸಿ |
| `map.zoomIn` | Zoom in | ಝೂಮ್ ಇನ್ |
| `map.zoomOut` | Zoom out | ಝೂಮ್ ಔಟ್ |
| `map.attributionToggle` | Toggle attribution | ಕೃತಜ್ಞತೆ ತೋರಿಸಿ ಅಥವಾ ಮರೆಮಾಡಿ |
| `map.hoverPc` | {name} Lok Sabha ({number}) | {name} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರ ({number}) |
| `map.closed` | Details for {name} closed. | {name} ಕ್ಷೇತ್ರದ ವಿವರಗಳನ್ನು ಮುಚ್ಚಲಾಗಿದೆ. |
| `map.closedPc` | Details for {name} Lok Sabha closed. | {name} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರದ ವಿವರಗಳನ್ನು ಮುಚ್ಚಲಾಗಿದೆ. |
| `map.attributionAc` | Constituencies: | ಕ್ಷೇತ್ರಗಳು: |
| `map.attributionPc` | Lok Sabha seats: built from | ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳು: ಆಧಾರ |
| `map.attributionModified` | modified | ಬದಲಾಯಿಸಲಾಗಿದೆ |

## search

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `search.label` | Find a constituency | ಕ್ಷೇತ್ರ ಹುಡುಕಿ |
| `search.placeholder` | Name, district or PIN code | ಹೆಸರು, ಜಿಲ್ಲೆ ಅಥವಾ ಪಿನ್ ಕೋಡ್ |
| `search.hint` | Type a constituency name, number or district, or a 6-digit PIN code. Or press the down arrow to browse all 224 constituencies. Press Enter to open one. | ಕ್ಷೇತ್ರದ ಹೆಸರು, ಸಂಖ್ಯೆ ಅಥವಾ ಜಿಲ್ಲೆ, ಅಥವಾ 6 ಅಂಕಿಯ ಪಿನ್ ಕೋಡ್ ಟೈಪ್ ಮಾಡಿ. ಅಥವಾ ಎಲ್ಲಾ 224 ಕ್ಷೇತ್ರಗಳನ್ನು ನೋಡಲು ಕೆಳಗಿನ ಬಾಣದ ಕೀ ಒತ್ತಿ. ಒಂದನ್ನು ತೆರೆಯಲು Enter ಒತ್ತಿ. |
| `search.listLabel` | Matching constituencies | ಹೊಂದುವ ಕ್ಷೇತ್ರಗಳು |
| `search.currentlyOpen` | (currently open) | (ಈಗ ತೆರೆದಿದೆ) |
| `search.foundOne` | {n} constituency found | {n} ಕ್ಷೇತ್ರ ಸಿಕ್ಕಿದೆ |
| `search.foundMany` | {n} constituencies found | {n} ಕ್ಷೇತ್ರಗಳು ಸಿಕ್ಕಿವೆ |
| `search.noneFound` | No constituencies found | ಯಾವುದೇ ಕ್ಷೇತ್ರ ಸಿಗಲಿಲ್ಲ |
| `search.noMatch` | No constituency matches that search. | ಈ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಕ್ಷೇತ್ರ ಹೊಂದುತ್ತಿಲ್ಲ. |

## pin

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `pin.box` | PIN code search | ಪಿನ್ ಕೋಡ್ ಹುಡುಕಾಟ |
| `pin.keepTyping` | PIN codes have 6 digits. Keep typing… | ಪಿನ್ ಕೋಡ್‌ನಲ್ಲಿ 6 ಅಂಕಿಗಳಿವೆ. ಟೈಪ್ ಮಾಡುತ್ತಾ ಇರಿ… |
| `pin.tooLong` | That's too many digits. A PIN code has exactly 6, for example 560001. | ಅಂಕಿಗಳು ಹೆಚ್ಚಾಗಿವೆ. ಪಿನ್ ಕೋಡ್‌ನಲ್ಲಿ ನಿಖರವಾಗಿ 6 ಅಂಕಿಗಳಿರುತ್ತವೆ, ಉದಾಹರಣೆಗೆ 560001. |
| `pin.mixed` | A PIN code is 6 digits only, for example 560001. To search by name, type letters only. | ಪಿನ್ ಕೋಡ್ ಕೇವಲ 6 ಅಂಕಿಗಳು, ಉದಾಹರಣೆಗೆ 560001. ಹೆಸರಿನಿಂದ ಹುಡುಕಲು ಅಕ್ಷರಗಳನ್ನು ಮಾತ್ರ ಟೈಪ್ ಮಾಡಿ. |
| `pin.loadError` | The PIN code list could not be loaded. Please check your connection and try again. | ಪಿನ್ ಕೋಡ್ ಪಟ್ಟಿಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. |
| `pin.loading` | Looking up the PIN code… | ಪಿನ್ ಕೋಡ್ ಹುಡುಕಲಾಗುತ್ತಿದೆ… |
| `pin.notKarnataka` | PIN {pin} isn't in India Post's list of Karnataka post offices. | ಪಿನ್ {pin} ಇಂಡಿಯಾ ಪೋಸ್ಟ್‌ನ ಕರ್ನಾಟಕ ಅಂಚೆ ಕಚೇರಿಗಳ ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ. |
| `pin.range` | Karnataka PIN codes run from {first} to {last}. | ಕರ್ನಾಟಕದ ಪಿನ್ ಕೋಡ್‌ಗಳು {first} ರಿಂದ {last} ರವರೆಗೆ ಇವೆ. |
| `pin.checkNumber` | Please check the number. | ದಯವಿಟ್ಟು ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. |
| `pin.noLocationOne` | PIN {pin} is in {district}, but its 1 post office has no reliable location, so we can't tell its constituency. | ಪಿನ್ {pin} {district} ಜಿಲ್ಲೆಯಲ್ಲಿದೆ, ಆದರೆ ಅದರ ಒಂದೇ ಅಂಚೆ ಕಚೇರಿಗೆ ವಿಶ್ವಾಸಾರ್ಹ ಸ್ಥಳ ಮಾಹಿತಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅದರ ಕ್ಷೇತ್ರವನ್ನು ಹೇಳಲು ಸಾಧ್ಯವಿಲ್ಲ. |
| `pin.noLocationMany` | PIN {pin} is in {district}, but none of its {n} post offices have a reliable location, so we can't tell its constituency. | ಪಿನ್ {pin} {district} ಜಿಲ್ಲೆಯಲ್ಲಿದೆ, ಆದರೆ ಅದರ {n} ಅಂಚೆ ಕಚೇರಿಗಳಲ್ಲಿ ಯಾವುದಕ್ಕೂ ವಿಶ್ವಾಸಾರ್ಹ ಸ್ಥಳ ಮಾಹಿತಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಅದರ ಕ್ಷೇತ್ರವನ್ನು ಹೇಳಲು ಸಾಧ್ಯವಿಲ್ಲ. |
| `pin.one` | PIN {pin} is most likely in {name} ({number}). It's open on the map. | ಪಿನ್ {pin} ಹೆಚ್ಚಾಗಿ {name} ({number}) ಕ್ಷೇತ್ರದಲ್ಲಿದೆ. ಅದನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ತೆರೆಯಲಾಗಿದೆ. |
| `pin.several` | PIN {pin} covers parts of these constituencies: | ಪಿನ್ {pin} ಈ ಕ್ಷೇತ್ರಗಳ ಭಾಗಗಳನ್ನು ಒಳಗೊಂಡಿದೆ: |
| `pin.severalCount` | {n} constituencies, listed below the search box. | {n} ಕ್ಷೇತ್ರಗಳು, ಹುಡುಕಾಟದ ಕೆಳಗೆ ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆ. |
| `pin.mla` | MLA: {name} ({party}) | ಶಾಸಕರು: {name} ({party}) |
| `pin.offices` | {n} of {total} post offices | {total} ರಲ್ಲಿ {n} ಅಂಚೆ ಕಚೇರಿಗಳು |
| `pin.eciNote` | PIN codes don't follow constituency borders exactly. To confirm your constituency, use the Election Commission's {link}. | ಪಿನ್ ಕೋಡ್‌ಗಳು ಕ್ಷೇತ್ರದ ಗಡಿಗಳನ್ನು ನಿಖರವಾಗಿ ಅನುಸರಿಸುವುದಿಲ್ಲ. ನಿಮ್ಮ ಕ್ಷೇತ್ರವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದ {link} ಬಳಸಿ. |
| `pin.eciLink` | official voter search | ಅಧಿಕೃತ ಮತದಾರರ ಹುಡುಕಾಟ |
| `pin.eciLinkHint` | (electoralsearch.eci.gov.in, opens in a new tab) | (electoralsearch.eci.gov.in, ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ) |
| `pin.credit` | PIN data: {source} on data.gov.in (updated {date}), under the {licence}. Searches stay in your browser and aren't saved. | ಪಿನ್ ದತ್ತಾಂಶ: {source}, data.gov.in ನಲ್ಲಿ ({date} ರಂದು ನವೀಕರಿಸಲಾಗಿದೆ), {licence} ಅಡಿಯಲ್ಲಿ. ಹುಡುಕಾಟಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತವೆ, ಎಲ್ಲಿಯೂ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ. |

## common

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `common.newTab` | (opens in a new tab) | (ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ) |
| `common.loading` | Loading… | ಲೋಡ್ ಆಗುತ್ತಿದೆ… |

## panel

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `panel.acEyebrow` | Assembly constituency {number} | ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರ {number} |
| `panel.pcEyebrow` | Lok Sabha constituency {number} | ಲೋಕಸಭಾ ಕ್ಷೇತ್ರ {number} |
| `panel.officialName` | Official name (ECI): {name} | ಅಧಿಕೃತ ಹೆಸರು (ಚುನಾವಣಾ ಆಯೋಗ): {name} |
| `panel.close` | Close details for {name} | {name} ವಿವರಗಳನ್ನು ಮುಚ್ಚಿ |
| `panel.closeTitle` | Close (Esc) | ಮುಚ್ಚಿ (Esc) |
| `panel.hint` | Constituency details. Press Escape or the close button to go back to the map. | ಕ್ಷೇತ್ರದ ವಿವರಗಳು. ನಕ್ಷೆಗೆ ಮರಳಲು Escape ಅಥವಾ ಮುಚ್ಚುವ ಬಟನ್ ಒತ್ತಿ. |
| `panel.district` | District | ಜಿಲ್ಲೆ |
| `panel.lokSabha` | Lok Sabha constituency | ಲೋಕಸಭಾ ಕ್ಷೇತ್ರ |
| `panel.reserved` | Reserved category | ಮೀಸಲು ವರ್ಗ |
| `panel.general` | General | ಸಾಮಾನ್ಯ |
| `panel.sc` | SC (Scheduled Castes) | ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) |
| `panel.st` | ST (Scheduled Tribes) | ಪರಿಶಿಷ್ಟ ಪಂಗಡ (ST) |
| `panel.acCount` | Assembly constituencies | ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳು |
| `panel.acListHeading` | Assembly constituencies in {name} | {name} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರದೊಳಗಿನ ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳು |

## results

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `results.yourMla` | Your MLA | ನಿಮ್ಮ ಶಾಸಕರು |
| `results.yourMp` | Your MP | ನಿಮ್ಮ ಸಂಸದರು |
| `results.mpPlace` | Lok Sabha {number}. {name} | ಲೋಕಸಭೆ {number}. {name} |
| `results.elected` | Elected {month} {year} | {month} {year} ರಲ್ಲಿ ಆಯ್ಕೆ |
| `results.byElection` | Won by-election, {month} {year} | ಉಪಚುನಾವಣೆಯಲ್ಲಿ ಗೆಲುವು, {month} {year} |
| `results.margin` | Margin: {n} votes | ಗೆಲುವಿನ ಅಂತರ: {n} ಮತಗಳು |
| `results.runnerUp` | Runner-up: {name} ({party}) | ಎರಡನೇ ಸ್ಥಾನ: {name} ({party}) |
| `results.source` | Source: | ಮೂಲ: |
| `results.eci` | Election Commission of India | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ |
| `results.archived` | (archived page) | (ಸಂಗ್ರಹಿಸಿದ ಪುಟ) |
| `results.excel` | (Excel file) | (Excel ಫೈಲ್) |
| `results.dataAsOf` | Data as of {date} | {date} ರಂತೆ ದತ್ತಾಂಶ |
| `results.checked` | Checked: {month} {year} | ಪರಿಶೀಲಿಸಿದ್ದು: {month} {year} |
| `results.loading` | Loading election results… | ಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ… |
| `results.error` | The election results could not be loaded. Please check your connection and reload the page. | ಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಪುಟವನ್ನು ಮತ್ತೆ ಲೋಡ್ ಮಾಡಿ. |
| `results.mistake` | Spotted a mistake? | ತಪ್ಪು ಕಂಡಿತೇ? |
| `results.report` | Report an error | ತಪ್ಪನ್ನು ವರದಿ ಮಾಡಿ |
| `results.reportHint` | (on GitHub, opens in a new tab) | (GitHub ನಲ್ಲಿ, ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ) |
| `results.months.1` | January | ಜನವರಿ |
| `results.months.2` | February | ಫೆಬ್ರವರಿ |
| `results.months.3` | March | ಮಾರ್ಚ್ |
| `results.months.4` | April | ಏಪ್ರಿಲ್ |
| `results.months.5` | May | ಮೇ |
| `results.months.6` | June | ಜೂನ್ |
| `results.months.7` | July | ಜುಲೈ |
| `results.months.8` | August | ಆಗಸ್ಟ್ |
| `results.months.9` | September | ಸೆಪ್ಟೆಂಬರ್ |
| `results.months.10` | October | ಅಕ್ಟೋಬರ್ |
| `results.months.11` | November | ನವೆಂಬರ್ |
| `results.months.12` | December | ಡಿಸೆಂಬರ್ |

## progress

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `progress.badge` | Built so far | ಇಲ್ಲಿಯವರೆಗೆ ನಿರ್ಮಿಸಿದ್ದು |
| `progress.intro` | The maps, party colours, MLA and MP details, PIN code search, Kannada, Compare, Insights and a daily game are all here. | ನಕ್ಷೆಗಳು, ಪಕ್ಷಗಳ ಬಣ್ಣಗಳು, ಶಾಸಕರು ಮತ್ತು ಸಂಸದರ ವಿವರಗಳು, ಪಿನ್ ಕೋಡ್ ಹುಡುಕಾಟ, ಕನ್ನಡ, ಹೋಲಿಕೆ, ಒಳನೋಟಗಳು ಮತ್ತು ದಿನದ ಆಟ — ಎಲ್ಲವೂ ಈಗ ಲಭ್ಯ. |
| `progress.heading` | Progress · {done} of {total} done | ಪ್ರಗತಿ · {total} ರಲ್ಲಿ {done} ಪೂರ್ಣ |
| `progress.barLabel` | Build progress | ನಿರ್ಮಾಣದ ಪ್ರಗತಿ |
| `progress.done` | (done) | (ಪೂರ್ಣ) |
| `progress.inProgress` | (in progress) | (ಪ್ರಗತಿಯಲ್ಲಿದೆ) |
| `progress.website` | Website set up and live | ವೆಬ್‌ಸೈಟ್ ಸಿದ್ಧ ಮತ್ತು ಲಭ್ಯ |
| `progress.districts` | Karnataka district map | ಕರ್ನಾಟಕದ ಜಿಲ್ಲಾ ನಕ್ಷೆ |
| `progress.boundaries` | Constituency boundaries | ಕ್ಷೇತ್ರಗಳ ಗಡಿಗಳು |
| `progress.data` | MLA and MP data (Election Commission of India) | ಶಾಸಕರು ಮತ್ತು ಸಂಸದರ ದತ್ತಾಂಶ (ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ) |
| `progress.colours` | Party colours on the map | ನಕ್ಷೆಯಲ್ಲಿ ಪಕ್ಷಗಳ ಬಣ್ಣಗಳು |
| `progress.lokSabha` | Lok Sabha map | ಲೋಕಸಭಾ ನಕ್ಷೆ |
| `progress.pin` | Search by PIN code | ಪಿನ್ ಕೋಡ್ ಮೂಲಕ ಹುಡುಕಾಟ |
| `progress.kannada` | Kannada and English | ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ |
| `progress.compare` | Compare two constituencies | ಎರಡು ಕ್ಷೇತ್ರಗಳ ಹೋಲಿಕೆ |
| `progress.insights` | Insights: charts from the data | ಒಳನೋಟಗಳು: ದತ್ತಾಂಶದಿಂದ ಚಾರ್ಟ್‌ಗಳು |
| `progress.game` | Daily game: Over or Under | ದಿನದ ಆಟ: ಹೆಚ್ಚೋ ಕಡಿಮೆಯೋ |
| `progress.security` | Security hardening | ಭದ್ರತೆಯ ಬಲವರ್ಧನೆ |

## insights

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `insights.metaTitle` | Insights | ಒಳನೋಟಗಳು |
| `insights.metaDescription` | Charts about Karnataka's MLAs and MPs: seats held by party, closest contests in 2023, seats by district, reserved seats and by-elections. Counted from official Election Commission of India results. | ಕರ್ನಾಟಕದ ಶಾಸಕರು ಮತ್ತು ಸಂಸದರ ಕುರಿತು ಚಾರ್ಟ್‌ಗಳು: ಪಕ್ಷವಾರು ಸ್ಥಾನಗಳು, 2023 ರ ಅತಿ ಕಡಿಮೆ ಅಂತರದ ಸ್ಪರ್ಧೆಗಳು, ಜಿಲ್ಲಾವಾರು ಸ್ಥಾನಗಳು, ಮೀಸಲು ಸ್ಥಾನಗಳು ಮತ್ತು ಉಪಚುನಾವಣೆಗಳು. ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದ ಅಧಿಕೃತ ಫಲಿತಾಂಶಗಳಿಂದ ಎಣಿಸಲಾಗಿದೆ. |
| `insights.heading` | Insights | ಒಳನೋಟಗಳು |
| `insights.subheading` | Facts about Karnataka's 224 assembly and 28 Lok Sabha seats, in charts. | ಕರ್ನಾಟಕದ 224 ವಿಧಾನಸಭಾ ಮತ್ತು 28 ಲೋಕಸಭಾ ಸ್ಥಾನಗಳ ಕುರಿತ ಮಾಹಿತಿ, ಚಾರ್ಟ್‌ಗಳಲ್ಲಿ. |
| `insights.intro` | Every number here is counted from the same verified Election Commission of India data as the map, never typed by hand. Click or tap a constituency to open it on the map. Each chart also has a table version. | ಇಲ್ಲಿನ ಪ್ರತಿಯೊಂದು ಸಂಖ್ಯೆಯನ್ನೂ ನಕ್ಷೆಯಲ್ಲಿರುವ ಅದೇ ಪರಿಶೀಲಿತ ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದ ದತ್ತಾಂಶದಿಂದ ಎಣಿಸಲಾಗಿದೆ, ಕೈಯಿಂದ ಬರೆದಿಲ್ಲ. ಯಾವುದೇ ಕ್ಷೇತ್ರವನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ತೆರೆಯಲು ಅದರ ಮೇಲೆ ಕ್ಲಿಕ್ ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡಿ. ಪ್ರತಿ ಚಾರ್ಟ್‌ಗೂ ಒಂದು ಕೋಷ್ಟಕ ರೂಪವಿದೆ. |
| `insights.contents` | Charts on this page | ಈ ಪುಟದಲ್ಲಿರುವ ಚಾರ್ಟ್‌ಗಳು |
| `insights.seatsTitle` | Seats held now, by party | ಈಗಿನ ಸ್ಥಾನಗಳು, ಪಕ್ಷವಾರು |
| `insights.seatsAssembly` | Assembly: {n} MLAs | ವಿಧಾನಸಭೆ: {n} ಶಾಸಕರು |
| `insights.seatsLokSabha` | Lok Sabha: {n} MPs | ಲೋಕಸಭೆ: {n} ಸಂಸದರು |
| `insights.seatsValue` | {n} of {total} | {total} ರಲ್ಲಿ {n} |
| `insights.seatsSource` | Election Commission of India: 2023 Assembly election and later by-elections | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ: 2023 ರ ವಿಧಾನಸಭಾ ಚುನಾವಣೆ ಮತ್ತು ನಂತರದ ಉಪಚುನಾವಣೆಗಳು |
| `insights.seatsSourceLs` | Election Commission of India: 2024 Lok Sabha election | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ: 2024 ರ ಲೋಕಸಭಾ ಚುನಾವಣೆ |
| `insights.marginsTitle` | Winning margins in 2023 | 2023 ರ ಗೆಲುವಿನ ಅಂತರಗಳು |
| `insights.closestTitle` | Closest contests in 2023 | 2023 ರಲ್ಲಿ ಅತಿ ಕಡಿಮೆ ಅಂತರದ ಸ್ಪರ್ಧೆಗಳು |
| `insights.largestTitle` | Largest winning margins in 2023 | 2023 ರಲ್ಲಿ ಅತಿ ಹೆಚ್ಚು ಗೆಲುವಿನ ಅಂತರಗಳು |
| `insights.marginsIntro` | The winning margin is the winner's votes minus the runner-up's votes, in the 2023 Assembly election. Some of these seats have had a by-election since. | ಗೆಲುವಿನ ಅಂತರ ಎಂದರೆ 2023 ರ ವಿಧಾನಸಭಾ ಚುನಾವಣೆಯಲ್ಲಿ ವಿಜೇತರ ಮತಗಳು ಮತ್ತು ಎರಡನೇ ಸ್ಥಾನ ಪಡೆದವರ ಮತಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸ. ಇವುಗಳಲ್ಲಿ ಕೆಲವು ಸ್ಥಾನಗಳಲ್ಲಿ ನಂತರ ಉಪಚುನಾವಣೆ ನಡೆದಿದೆ. |
| `insights.marginsSource` | Election Commission of India: 2023 Assembly election results | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ: 2023 ರ ವಿಧಾನಸಭಾ ಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳು |
| `insights.votes` | {n} votes | {n} ಮತಗಳು |
| `insights.districtTitle` | Seats by district, by party | ಜಿಲ್ಲಾವಾರು ಸ್ಥಾನಗಳು, ಪಕ್ಷವಾರು |
| `insights.districtIntro` | Each square is one assembly constituency, labelled and coloured by its current MLA's party. | ಪ್ರತಿ ಚೌಕವೂ ಒಂದು ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರ; ಅದರ ಈಗಿನ ಶಾಸಕರ ಪಕ್ಷದ ಹೆಸರು ಮತ್ತು ಬಣ್ಣದೊಂದಿಗೆ. |
| `insights.districtSeats` | {n} seats | {n} ಸ್ಥಾನಗಳು |
| `insights.districtSource` | Election Commission of India (current MLAs); districts from this site's constituency list | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ (ಈಗಿನ ಶಾಸಕರು); ಜಿಲ್ಲೆಗಳು ಈ ತಾಣದ ಕ್ಷೇತ್ರ ಪಟ್ಟಿಯಿಂದ |
| `insights.reservedTitle` | Reserved seats by party | ಮೀಸಲು ಸ್ಥಾನಗಳು, ಪಕ್ಷವಾರು |
| `insights.reservedIntro` | Seats reserved for Scheduled Castes (SC) and Scheduled Tribes (ST), and general seats, by the current MLA's party. | ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ಮತ್ತು ಪರಿಶಿಷ್ಟ ಪಂಗಡಗಳಿಗೆ (ST) ಮೀಸಲಾದ ಸ್ಥಾನಗಳು ಮತ್ತು ಸಾಮಾನ್ಯ ಸ್ಥಾನಗಳು, ಈಗಿನ ಶಾಸಕರ ಪಕ್ಷವಾರು. |
| `insights.reservedSource` | Election Commission of India (current MLAs); reserved categories from the 2008 delimitation (DataMeet) | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ (ಈಗಿನ ಶಾಸಕರು); ಮೀಸಲು ವರ್ಗಗಳು 2008 ರ ಕ್ಷೇತ್ರ ಪುನರ್ವಿಂಗಡಣೆಯಿಂದ (DataMeet) |
| `insights.byTitle` | By-elections since 2023 | 2023 ರ ನಂತರದ ಉಪಚುನಾವಣೆಗಳು |
| `insights.byIntro` | Assembly seats that have had a by-election since the 2023 election, with the party that won in 2023 and in the by-election. | 2023 ರ ಚುನಾವಣೆಯ ನಂತರ ಉಪಚುನಾವಣೆ ನಡೆದ ವಿಧಾನಸಭಾ ಸ್ಥಾನಗಳು; 2023 ರಲ್ಲಿ ಮತ್ತು ಉಪಚುನಾವಣೆಯಲ್ಲಿ ಗೆದ್ದ ಪಕ್ಷಗಳೊಂದಿಗೆ. |
| `insights.bySummary` | {changed} of {total} seats changed party. | {total} ಸ್ಥಾನಗಳಲ್ಲಿ {changed} ಸ್ಥಾನಗಳಲ್ಲಿ ಪಕ್ಷ ಬದಲಾಗಿದೆ. |
| `insights.byChanged` | Changed party | ಪಕ್ಷ ಬದಲಾಗಿದೆ |
| `insights.bySame` | Same party | ಅದೇ ಪಕ್ಷ |
| `insights.by2023` | 2023 | 2023 |
| `insights.byNow` | By-election | ಉಪಚುನಾವಣೆ |
| `insights.byWhen` | {month} {year} | {month} {year} |
| `insights.bySource` | Election Commission of India: 2023 Assembly results and by-election results | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ: 2023 ರ ವಿಧಾನಸಭಾ ಫಲಿತಾಂಶಗಳು ಮತ್ತು ಉಪಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳು |
| `insights.aboutData` | How this data was collected | ಈ ದತ್ತಾಂಶವನ್ನು ಹೇಗೆ ಸಂಗ್ರಹಿಸಲಾಯಿತು |
| `insights.tableShow` | Table version | ಕೋಷ್ಟಕ ರೂಪ |
| `insights.party` | Party | ಪಕ್ಷ |
| `insights.seats` | Seats | ಸ್ಥಾನಗಳು |
| `insights.constituency` | Constituency | ಕ್ಷೇತ್ರ |
| `insights.margin` | Winning margin | ಗೆಲುವಿನ ಅಂತರ |
| `insights.winner` | Winning party (2023) | ಗೆದ್ದ ಪಕ್ಷ (2023) |
| `insights.district` | District | ಜಿಲ್ಲೆ |
| `insights.total` | Total | ಒಟ್ಟು |
| `insights.category` | Category | ವರ್ಗ |
| `insights.when` | By-election | ಉಪಚುನಾವಣೆ |
| `insights.result` | Result | ಫಲಿತಾಂಶ |
| `insights.keyHeading` | Party labels | ಪಕ್ಷಗಳ ಸಂಕೇತಗಳು |
| `insights.seatLabel` | {label}: {name} ({number}), {party} | {label}: {name} ({number}), {party} |

## game

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `game.metaTitle` | Over or Under: a daily game | ಹೆಚ್ಚೋ ಕಡಿಮೆಯೋ: ದಿನದ ಆಟ |
| `game.metaDescription` | Five questions a day about Karnataka's constituencies, the same for everyone, from official Election Commission of India results. | ಕರ್ನಾಟಕದ ಕ್ಷೇತ್ರಗಳ ಕುರಿತು ದಿನಕ್ಕೆ ಐದು ಪ್ರಶ್ನೆಗಳು, ಎಲ್ಲರಿಗೂ ಒಂದೇ — ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದ ಅಧಿಕೃತ ಫಲಿತಾಂಶಗಳಿಂದ. |
| `game.heading` | Over or Under | ಹೆಚ್ಚೋ ಕಡಿಮೆಯೋ |
| `game.subheading` | 5 questions a day about Karnataka's constituencies. The same 5 for everyone, with new ones every day at midnight (India time). | ಕರ್ನಾಟಕದ ಕ್ಷೇತ್ರಗಳ ಕುರಿತು ದಿನಕ್ಕೆ 5 ಪ್ರಶ್ನೆಗಳು. ಎಲ್ಲರಿಗೂ ಅದೇ 5; ಪ್ರತಿ ದಿನ ಮಧ್ಯರಾತ್ರಿ (ಭಾರತದ ಸಮಯ) ಹೊಸ ಪ್ರಶ್ನೆಗಳು. |
| `game.gameNo` | Game #{n} · {date} | ಆಟ #{n} · {date} |
| `game.questionOf` | Question {n} of {total} | {total} ರಲ್ಲಿ {n} ನೇ ಪ್ರಶ್ನೆ |
| `game.margin2023` | Was the winning margin in {name} in 2023 over or under {threshold} votes? | 2023 ರಲ್ಲಿ {name} ಕ್ಷೇತ್ರದ ಗೆಲುವಿನ ಅಂತರ {threshold} ಮತಗಳಿಗಿಂತ ಹೆಚ್ಚೋ ಕಡಿಮೆಯೋ? |
| `game.margin2024` | Was the winning margin in the {name} Lok Sabha seat in 2024 over or under {threshold} votes? | 2024 ರಲ್ಲಿ {name} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರದ ಗೆಲುವಿನ ಅಂತರ {threshold} ಮತಗಳಿಗಿಂತ ಹೆಚ್ಚೋ ಕಡಿಮೆಯೋ? |
| `game.district` | Is {name} in {district} district? | {name} ಕ್ಷೇತ್ರ {district} ಜಿಲ್ಲೆಯಲ್ಲಿದೆಯೇ? |
| `game.lokSabha` | Is {name} part of the {seat} Lok Sabha seat? | {name} ಕ್ಷೇತ್ರ {seat} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರದ ಭಾಗವೇ? |
| `game.reservedSC` | Is {name} a seat reserved for Scheduled Castes (SC)? | {name} ಕ್ಷೇತ್ರ ಪರಿಶಿಷ್ಟ ಜಾತಿಗೆ (SC) ಮೀಸಲಾಗಿದೆಯೇ? |
| `game.reservedST` | Is {name} a seat reserved for Scheduled Tribes (ST)? | {name} ಕ್ಷೇತ್ರ ಪರಿಶಿಷ್ಟ ಪಂಗಡಕ್ಕೆ (ST) ಮೀಸಲಾಗಿದೆಯೇ? |
| `game.over` | Over | ಹೆಚ್ಚು |
| `game.under` | Under | ಕಡಿಮೆ |
| `game.yes` | Yes | ಹೌದು |
| `game.no` | No | ಇಲ್ಲ |
| `game.answersLabel` | Your answer | ನಿಮ್ಮ ಉತ್ತರ |
| `game.youAnswered` | You answered: {answer}. | ನಿಮ್ಮ ಉತ್ತರ: {answer}. |
| `game.correct` | Correct | ಸರಿ |
| `game.wrong` | Not quite | ತಪ್ಪು |
| `game.factMargin2023` | The winning margin in {name} in 2023 was {n} votes. | 2023 ರಲ್ಲಿ {name} ಕ್ಷೇತ್ರದ ಗೆಲುವಿನ ಅಂತರ {n} ಮತಗಳು. |
| `game.factMargin2024` | The winning margin in the {name} Lok Sabha seat in 2024 was {n} votes. | 2024 ರಲ್ಲಿ {name} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರದ ಗೆಲುವಿನ ಅಂತರ {n} ಮತಗಳು. |
| `game.factDistrict` | {name} is in {district} district. | {name} ಕ್ಷೇತ್ರ {district} ಜಿಲ್ಲೆಯಲ್ಲಿದೆ. |
| `game.factLokSabha` | {name} is part of the {seat} Lok Sabha seat. | {name} ಕ್ಷೇತ್ರ {seat} ಲೋಕಸಭಾ ಕ್ಷೇತ್ರದ ಭಾಗ. |
| `game.factSC` | {name} is reserved for Scheduled Castes (SC). | {name} ಕ್ಷೇತ್ರ ಪರಿಶಿಷ್ಟ ಜಾತಿಗೆ (SC) ಮೀಸಲಾಗಿದೆ. |
| `game.factST` | {name} is reserved for Scheduled Tribes (ST). | {name} ಕ್ಷೇತ್ರ ಪರಿಶಿಷ್ಟ ಪಂಗಡಕ್ಕೆ (ST) ಮೀಸಲಾಗಿದೆ. |
| `game.factGeneral` | {name} is a general seat (not reserved). | {name} ಸಾಮಾನ್ಯ ಕ್ಷೇತ್ರ (ಮೀಸಲು ಇಲ್ಲ). |
| `game.won2023` | Won in 2023: {name} ({party}) | 2023 ರಲ್ಲಿ ಗೆದ್ದವರು: {name} ({party}) |
| `game.mla` | MLA: {name} ({party}) | ಶಾಸಕರು: {name} ({party}) |
| `game.mlaByElection` | MLA since the by-election in {month} {year}: {name} ({party}) | {month} {year} ಉಪಚುನಾವಣೆಯಿಂದ ಶಾಸಕರು: {name} ({party}) |
| `game.mp` | MP: {name} ({party}) | ಸಂಸದರು: {name} ({party}) |
| `game.placeSource` | where the district and seat facts come from | ಜಿಲ್ಲೆ ಮತ್ತು ಕ್ಷೇತ್ರದ ಮಾಹಿತಿಯ ಮೂಲ |
| `game.next` | Next question | ಮುಂದಿನ ಪ್ರಶ್ನೆ |
| `game.finish` | See your score | ನಿಮ್ಮ ಅಂಕ ನೋಡಿ |
| `game.scoreHeading` | Your score | ನಿಮ್ಮ ಅಂಕ |
| `game.score` | {score} out of {total} | {total} ರಲ್ಲಿ {score} |
| `game.resultRight` | right | ಸರಿ |
| `game.resultWrong` | wrong | ತಪ್ಪು |
| `game.resultsLabel` | Your answers: {list} | ನಿಮ್ಮ ಉತ್ತರಗಳು: {list} |
| `game.shareButton` | Share result | ಫಲಿತಾಂಶ ಹಂಚಿಕೊಳ್ಳಿ |
| `game.copied` | Copied! Paste it anywhere to share. | ನಕಲಿಸಲಾಗಿದೆ! ಹಂಚಿಕೊಳ್ಳಲು ಎಲ್ಲಿಯಾದರೂ ಅಂಟಿಸಿ. |
| `game.copyFailed` | Couldn't copy automatically. Select the text below and copy it. | ತಾನಾಗಿ ನಕಲಿಸಲು ಆಗಲಿಲ್ಲ. ಕೆಳಗಿನ ಪಠ್ಯವನ್ನು ಆರಿಸಿ ನಕಲಿಸಿ. |
| `game.shareText` | State Karnataka · Over or Under #{n} | State Karnataka · ಹೆಚ್ಚೋ ಕಡಿಮೆಯೋ #{n} |
| `game.streakOne` | Streak: 1 day | ಸತತ ಆಟ: 1 ದಿನ |
| `game.streakMany` | Streak: {n} days in a row | ಸತತ ಆಟ: {n} ದಿನಗಳು |
| `game.comeBack` | Come back tomorrow for 5 new questions. | 5 ಹೊಸ ಪ್ರಶ್ನೆಗಳಿಗಾಗಿ ನಾಳೆ ಮತ್ತೆ ಬನ್ನಿ. |
| `game.privacy` | Your score and streak are kept only in this browser. Nothing is sent to a server, and there are no accounts or tracking. | ನಿಮ್ಮ ಅಂಕ ಮತ್ತು ಸತತ ಆಟದ ದಿನಗಳನ್ನು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಇಡಲಾಗುತ್ತದೆ. ಯಾವುದನ್ನೂ ಸರ್ವರ್‌ಗೆ ಕಳುಹಿಸುವುದಿಲ್ಲ; ಖಾತೆಗಳಿಲ್ಲ, ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ. |
| `game.howHeading` | How does everyone get the same questions? | ಎಲ್ಲರಿಗೂ ಅದೇ ಪ್ರಶ್ನೆಗಳು ಹೇಗೆ ಸಿಗುತ್ತವೆ? |
| `game.howText` | Today's date (in India) is turned into a number, and that number shuffles the facts in exactly the same way on every phone and computer, like shuffling a pack of cards the same way every time. So everyone gets the same 5 questions today, and tomorrow's date gives a new 5. Only the date is used: nothing about you, and your answers never leave this browser. | ಇಂದಿನ ದಿನಾಂಕವನ್ನು (ಭಾರತದ ಸಮಯ) ಒಂದು ಸಂಖ್ಯೆಯಾಗಿ ಬದಲಿಸಲಾಗುತ್ತದೆ. ಆ ಸಂಖ್ಯೆ ಪ್ರತಿ ಫೋನ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲೂ ಮಾಹಿತಿಯನ್ನು ಒಂದೇ ರೀತಿ ಕಲಸುತ್ತದೆ — ಪ್ರತಿ ಬಾರಿಯೂ ಇಸ್ಪೀಟು ಎಲೆಗಳನ್ನು ಒಂದೇ ರೀತಿ ಕಲಸಿದಂತೆ. ಹೀಗಾಗಿ ಇಂದು ಎಲ್ಲರಿಗೂ ಅದೇ 5 ಪ್ರಶ್ನೆಗಳು; ನಾಳೆಯ ದಿನಾಂಕ ಹೊಸ 5 ಪ್ರಶ್ನೆಗಳನ್ನು ಕೊಡುತ್ತದೆ. ದಿನಾಂಕವನ್ನು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ: ನಿಮ್ಮ ಕುರಿತು ಯಾವ ಮಾಹಿತಿಯನ್ನೂ ಅಲ್ಲ, ಮತ್ತು ನಿಮ್ಮ ಉತ್ತರಗಳು ಈ ಬ್ರೌಸರ್‌ನಿಂದ ಹೊರಗೆ ಹೋಗುವುದಿಲ್ಲ. |
| `game.homeCta` | Play today's Over or Under | ಇಂದಿನ ಹೆಚ್ಚೋ ಕಡಿಮೆಯೋ ಆಡಿ |

## compare

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `compare.metaTitle` | Compare constituencies | ಕ್ಷೇತ್ರಗಳ ಹೋಲಿಕೆ |
| `compare.metaDescription` | Compare two of Karnataka's 224 assembly constituencies side by side: district, Lok Sabha seat, reserved category, current MLA, party, winning margin and runner-up, from official Election Commission of India results. | ಕರ್ನಾಟಕದ 224 ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಎರಡನ್ನು ಅಕ್ಕಪಕ್ಕದಲ್ಲಿ ಹೋಲಿಸಿ: ಜಿಲ್ಲೆ, ಲೋಕಸಭಾ ಕ್ಷೇತ್ರ, ಮೀಸಲು ವರ್ಗ, ಈಗಿನ ಶಾಸಕರು, ಪಕ್ಷ, ಗೆಲುವಿನ ಅಂತರ ಮತ್ತು ಎರಡನೇ ಸ್ಥಾನ — ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದ ಅಧಿಕೃತ ಫಲಿತಾಂಶಗಳಿಂದ. |
| `compare.pairTitle` | Compare {a} and {b} | {a} ಮತ್ತು {b} ಹೋಲಿಕೆ |
| `compare.pairDescription` | {a} ({aNo}) and {b} ({bNo}) side by side: current MLA, party, winning margin and runner-up, from official Election Commission of India results. | {a} ({aNo}) ಮತ್ತು {b} ({bNo}) ಅಕ್ಕಪಕ್ಕದಲ್ಲಿ: ಈಗಿನ ಶಾಸಕರು, ಪಕ್ಷ, ಗೆಲುವಿನ ಅಂತರ ಮತ್ತು ಎರಡನೇ ಸ್ಥಾನ — ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದ ಅಧಿಕೃತ ಫಲಿತಾಂಶಗಳಿಂದ. |
| `compare.heading` | Compare constituencies | ಕ್ಷೇತ್ರಗಳ ಹೋಲಿಕೆ |
| `compare.subheading` | Pick two of Karnataka's 224 assembly constituencies to see them side by side. | ಕರ್ನಾಟಕದ 224 ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಎರಡನ್ನು ಆರಿಸಿ, ಅಕ್ಕಪಕ್ಕದಲ್ಲಿ ನೋಡಿ. |
| `compare.firstLabel` | First constituency | ಮೊದಲ ಕ್ಷೇತ್ರ |
| `compare.secondLabel` | Second constituency | ಎರಡನೇ ಕ್ಷೇತ್ರ |
| `compare.pickerHint` | Type a name, number or district, then use the arrow keys and Enter to choose. | ಹೆಸರು, ಸಂಖ್ಯೆ ಅಥವಾ ಜಿಲ್ಲೆ ಟೈಪ್ ಮಾಡಿ, ನಂತರ ಬಾಣದ ಕೀಗಳು ಮತ್ತು Enter ಬಳಸಿ ಆರಿಸಿ. |
| `compare.pickerPlaceholder` | Name or district | ಹೆಸರು ಅಥವಾ ಜಿಲ್ಲೆ |
| `compare.chosen` | Chosen: {name} ({number}) | ಆರಿಸಿದ್ದು: {name} ({number}) |
| `compare.notChosen` | Not chosen yet | ಇನ್ನೂ ಆರಿಸಿಲ್ಲ |
| `compare.sameTwice` | {name} is already chosen. Please pick a different constituency. | {name} ಈಗಾಗಲೇ ಆರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಬೇರೆ ಕ್ಷೇತ್ರವನ್ನು ಆರಿಸಿ. |
| `compare.pickTwo` | Choose two constituencies above to compare them. | ಹೋಲಿಸಲು ಮೇಲೆ ಎರಡು ಕ್ಷೇತ್ರಗಳನ್ನು ಆರಿಸಿ. |
| `compare.pickOneMore` | Now choose a second constituency to compare with {name}. | ಈಗ {name} ಜೊತೆ ಹೋಲಿಸಲು ಎರಡನೇ ಕ್ಷೇತ್ರವನ್ನು ಆರಿಸಿ. |
| `compare.tableCaption` | {a} and {b}, side by side | {a} ಮತ್ತು {b}, ಅಕ್ಕಪಕ್ಕದಲ್ಲಿ |
| `compare.district` | District | ಜಿಲ್ಲೆ |
| `compare.lokSabha` | Lok Sabha seat | ಲೋಕಸಭಾ ಕ್ಷೇತ್ರ |
| `compare.reserved` | Reserved category | ಮೀಸಲು ವರ್ಗ |
| `compare.mla` | Current MLA | ಈಗಿನ ಶಾಸಕರು |
| `compare.party` | Party | ಪಕ್ಷ |
| `compare.elected` | Elected | ಆಯ್ಕೆ |
| `compare.margin` | Winning margin | ಗೆಲುವಿನ ಅಂತರ |
| `compare.runnerUp` | Runner-up | ಎರಡನೇ ಸ್ಥಾನ |
| `compare.source` | Source | ಮೂಲ |
| `compare.votes` | {n} votes | {n} ಮತಗಳು |
| `compare.nameAndParty` | {name} ({party}) | {name} ({party}) |
| `compare.noResult` | Not in our verified data | ನಮ್ಮ ಪರಿಶೀಲಿತ ದತ್ತಾಂಶದಲ್ಲಿ ಇಲ್ಲ |
| `compare.swap` | Swap sides | ಬದಿ ಬದಲಿಸಿ |
| `compare.openOnMap` | Open {name} on the map | {name} ಅನ್ನು ನಕ್ಷೆಯಲ್ಲಿ ತೆರೆಯಿರಿ |
| `compare.onlyVerified` | Only facts from official Election Commission of India results are shown. Turnout and vote share are not included, because this site doesn't have verified figures for them. | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದ ಅಧಿಕೃತ ಫಲಿತಾಂಶಗಳ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗಿದೆ. ಮತದಾನದ ಪ್ರಮಾಣ ಮತ್ತು ಮತಗಳ ಪಾಲು ಇಲ್ಲಿ ಇಲ್ಲ, ಏಕೆಂದರೆ ಅವುಗಳ ಪರಿಶೀಲಿತ ಅಂಕಿಅಂಶಗಳು ಈ ತಾಣದಲ್ಲಿ ಇಲ್ಲ. |
| `compare.shareHint` | To share this comparison, copy the link from the address bar. | ಈ ಹೋಲಿಕೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳಲು, ವಿಳಾಸ ಪಟ್ಟಿಯಿಂದ ಲಿಂಕ್ ನಕಲಿಸಿ. |
| `compare.compareButton` | Compare with another constituency | ಇನ್ನೊಂದು ಕ್ಷೇತ್ರದೊಂದಿಗೆ ಹೋಲಿಸಿ |
| `compare.exploreLink` | Compare two constituencies | ಎರಡು ಕ್ಷೇತ್ರಗಳನ್ನು ಹೋಲಿಸಿ |
| `compare.notFoundHeading` | Comparison not found | ಹೋಲಿಕೆ ಸಿಗಲಿಲ್ಲ |
| `compare.notFoundText` | That link doesn’t match two different constituencies out of Karnataka’s 224. It may have a typo, or the link may be out of date. | ಈ ಲಿಂಕ್ ಕರ್ನಾಟಕದ 224 ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಎರಡು ಬೇರೆ ಬೇರೆ ಕ್ಷೇತ್ರಗಳಿಗೆ ಹೊಂದುತ್ತಿಲ್ಲ. ಅದರಲ್ಲಿ ಅಕ್ಷರ ತಪ್ಪು ಇರಬಹುದು, ಅಥವಾ ಲಿಂಕ್ ಹಳೆಯದಾಗಿರಬಹುದು. |
| `compare.notFoundBack` | Start a new comparison | ಹೊಸ ಹೋಲಿಕೆ ಆರಂಭಿಸಿ |
| `compare.loading` | Loading the comparison… | ಹೋಲಿಕೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ… |

## notFound

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `notFound.pageHeading` | Page not found | ಪುಟ ಸಿಗಲಿಲ್ಲ |
| `notFound.pageText` | This address doesn’t match any page here. It may have a typo, or the page may have moved. | ಈ ವಿಳಾಸ ಇಲ್ಲಿನ ಯಾವುದೇ ಪುಟಕ್ಕೆ ಹೊಂದುತ್ತಿಲ್ಲ. ಅದರಲ್ಲಿ ಅಕ್ಷರ ತಪ್ಪು ಇರಬಹುದು, ಅಥವಾ ಪುಟ ಬೇರೆಡೆಗೆ ಹೋಗಿರಬಹುದು. |
| `notFound.pageHome` | Go to Home | ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ |
| `notFound.pageExplore` | Explore the map | ನಕ್ಷೆ ನೋಡಿ |
| `notFound.acHeading` | Constituency not found | ಕ್ಷೇತ್ರ ಸಿಗಲಿಲ್ಲ |
| `notFound.acText` | That link doesn’t match any of Karnataka’s 224 assembly constituencies. It may have a typo, or the link may be out of date. You can pick a constituency on the map below. | ಈ ಲಿಂಕ್ ಕರ್ನಾಟಕದ 224 ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಯಾವುದಕ್ಕೂ ಹೊಂದುತ್ತಿಲ್ಲ. ಅದರಲ್ಲಿ ಅಕ್ಷರ ತಪ್ಪು ಇರಬಹುದು, ಅಥವಾ ಲಿಂಕ್ ಹಳೆಯದಾಗಿರಬಹುದು. ಕೆಳಗಿನ ನಕ್ಷೆಯಲ್ಲಿ ಕ್ಷೇತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಬಹುದು. |
| `notFound.acBack` | Back to the full map | ಪೂರ್ಣ ನಕ್ಷೆಗೆ ಹಿಂತಿರುಗಿ |
| `notFound.pcHeading` | Lok Sabha constituency not found | ಲೋಕಸಭಾ ಕ್ಷೇತ್ರ ಸಿಗಲಿಲ್ಲ |
| `notFound.pcText` | That link doesn’t match any of Karnataka’s 28 Lok Sabha constituencies. It may have a typo, or the link may be out of date. You can pick a seat on the map below. | ಈ ಲಿಂಕ್ ಕರ್ನಾಟಕದ 28 ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಯಾವುದಕ್ಕೂ ಹೊಂದುತ್ತಿಲ್ಲ. ಅದರಲ್ಲಿ ಅಕ್ಷರ ತಪ್ಪು ಇರಬಹುದು, ಅಥವಾ ಲಿಂಕ್ ಹಳೆಯದಾಗಿರಬಹುದು. ಕೆಳಗಿನ ನಕ್ಷೆಯಲ್ಲಿ ಕ್ಷೇತ್ರವನ್ನು ಆಯ್ಕೆ ಮಾಡಬಹುದು. |
| `notFound.pcBack` | Back to the Lok Sabha map | ಲೋಕಸಭಾ ನಕ್ಷೆಗೆ ಹಿಂತಿರುಗಿ |

## about

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `about.headingBefore` | About | *(empty)* |
| `about.headingAfter` | *(empty)* | ಕುರಿತು |
| `about.whyHeading` | Why I built this | ನಾನು ಇದನ್ನು ಏಕೆ ನಿರ್ಮಿಸಿದೆ |
| `about.whyLead` | Democracy works better when people know who represents them. | ಜನರಿಗೆ ತಮ್ಮನ್ನು ಯಾರು ಪ್ರತಿನಿಧಿಸುತ್ತಾರೆ ಎಂದು ತಿಳಿದಾಗ ಪ್ರಜಾಪ್ರಭುತ್ವ ಇನ್ನಷ್ಟು ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. |
| `about.whyText` | This site makes it easy for anyone in Karnataka to find their constituency, MLA and MP in one place, in English and Kannada. | ಕರ್ನಾಟಕದ ಯಾರಾದರೂ ತಮ್ಮ ಕ್ಷೇತ್ರ, ಶಾಸಕರು ಮತ್ತು ಸಂಸದರನ್ನು ಒಂದೇ ಕಡೆ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡದಲ್ಲಿ ಸುಲಭವಾಗಿ ಹುಡುಕಲು ಈ ತಾಣ ಸಹಾಯ ಮಾಡುತ್ತದೆ. |
| `about.principlesHeading` | Our principles | ನಮ್ಮ ತತ್ವಗಳು |
| `about.nonPartisanTitle` | Non-partisan | ಪಕ್ಷಾತೀತ |
| `about.nonPartisanText` | Every party is shown in the same way. Facts only: no opinions, predictions or rankings of politicians. | ಪ್ರತಿಯೊಂದು ಪಕ್ಷವನ್ನೂ ಒಂದೇ ರೀತಿ ತೋರಿಸಲಾಗುತ್ತದೆ. ಸತ್ಯಾಂಶಗಳು ಮಾತ್ರ: ಅಭಿಪ್ರಾಯ, ಭವಿಷ್ಯ ಅಥವಾ ರಾಜಕಾರಣಿಗಳ ಶ್ರೇಯಾಂಕ ಇಲ್ಲ. |
| `about.verifiedTitle` | Verified official data | ಪರಿಶೀಲಿತ ಅಧಿಕೃತ ದತ್ತಾಂಶ |
| `about.verifiedText` | Election results come from the Election Commission of India, with the source and date on every one. | ಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳು ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗದಿಂದ ಬಂದಿವೆ; ಪ್ರತಿಯೊಂದರಲ್ಲೂ ಮೂಲ ಮತ್ತು ದಿನಾಂಕವಿದೆ. |
| `about.privacyTitle` | Privacy first | ಗೌಪ್ಯತೆಗೆ ಮೊದಲ ಆದ್ಯತೆ |
| `about.privacyText` | No accounts, no cookies and no tracking. What you search for stays in your browser. | ಖಾತೆಗಳಿಲ್ಲ, ಕುಕೀಗಳಿಲ್ಲ, ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ. ನೀವು ಹುಡುಕುವುದು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. |
| `about.accessibleTitle` | Accessible to all | ಎಲ್ಲರಿಗೂ ಸುಲಭ |
| `about.accessibleText` | In English and Kannada, on phones and computers, and built to work with a keyboard and screen readers. | ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ, ಫೋನ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್‌ಗಳಲ್ಲಿ. ಕೀಬೋರ್ಡ್ ಮತ್ತು ಸ್ಕ್ರೀನ್ ರೀಡರ್‌ಗಳೊಂದಿಗೂ ಬಳಸಲು ಆಗುವಂತೆ ನಿರ್ಮಿಸಲಾಗಿದೆ. |
| `about.contents` | On this page | ಈ ಪುಟದಲ್ಲಿ |
| `about.sourcesHeading` | Data sources and licences | ದತ್ತಾಂಶ ಮೂಲಗಳು ಮತ್ತು ಪರವಾನಗಿಗಳು |
| `about.sourcesIntro` | Here is where each piece of data comes from, the licence or terms it is used under, and what we changed. | ಪ್ರತಿಯೊಂದು ದತ್ತಾಂಶ ಎಲ್ಲಿಂದ ಬಂದಿದೆ, ಅದನ್ನು ಯಾವ ಪರವಾನಗಿ ಅಥವಾ ನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ ಬಳಸಲಾಗಿದೆ ಮತ್ತು ನಾವು ಏನು ಬದಲಾಯಿಸಿದ್ದೇವೆ ಎಂಬುದು ಇಲ್ಲಿದೆ. |
| `about.sourceLabel` | Source: | ಮೂಲ: |
| `about.licenceLabel` | Licence: | ಪರವಾನಗಿ: |
| `about.changesLabel` | What we changed: | ನಾವು ಮಾಡಿದ ಬದಲಾವಣೆಗಳು: |
| `about.creditLabel` | Credit: | ಉಲ್ಲೇಖ: |
| `about.sources.districts.title` | District boundaries | ಜಿಲ್ಲಾ ಗಡಿಗಳು |
| `about.sources.districts.what` | Karnataka's 31 districts | ಕರ್ನಾಟಕದ 31 ಜಿಲ್ಲೆಗಳು |
| `about.sources.districts.source` | © OpenStreetMap contributors | © OpenStreetMap contributors |
| `about.sources.districts.licence` | Open Database License (ODbL) 1.0 | Open Database License (ODbL) 1.0 |
| `about.sources.districts.changes` | Simplified the shapes and checked the Kannada names by hand. | ಆಕಾರಗಳನ್ನು ಸರಳಗೊಳಿಸಲಾಗಿದೆ ಮತ್ತು ಕನ್ನಡ ಹೆಸರುಗಳನ್ನು ಕೈಯಾರೆ ಪರಿಶೀಲಿಸಲಾಗಿದೆ. |
| `about.sources.assembly.title` | Assembly constituency boundaries | ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳ ಗಡಿಗಳು |
| `about.sources.assembly.what` | All 224 constituencies, 2008 delimitation | ಎಲ್ಲಾ 224 ಕ್ಷೇತ್ರಗಳು, 2008 ರ ಕ್ಷೇತ್ರ ಪುನರ್ವಿಂಗಡಣೆ |
| `about.sources.assembly.source` | DataMeet India community | DataMeet India community |
| `about.sources.assembly.licence` | Creative Commons Attribution 2.5 India (CC BY 2.5 IN) | Creative Commons Attribution 2.5 India (CC BY 2.5 IN) |
| `about.sources.assembly.changes` | Kept only Karnataka, simplified the shapes, tidied names and added current districts. | ಕರ್ನಾಟಕವನ್ನು ಮಾತ್ರ ಉಳಿಸಿಕೊಳ್ಳಲಾಗಿದೆ, ಆಕಾರಗಳನ್ನು ಸರಳಗೊಳಿಸಲಾಗಿದೆ, ಹೆಸರುಗಳನ್ನು ಸರಿಪಡಿಸಲಾಗಿದೆ ಮತ್ತು ಈಗಿನ ಜಿಲ್ಲೆಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ. |
| `about.sources.lokSabha.title` | Lok Sabha constituency boundaries | ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳ ಗಡಿಗಳು |
| `about.sources.lokSabha.what` | All 28 constituencies, 2008 delimitation | ಎಲ್ಲಾ 28 ಕ್ಷೇತ್ರಗಳು, 2008 ರ ಕ್ಷೇತ್ರ ಪುನರ್ವಿಂಗಡಣೆ |
| `about.sources.lokSabha.source` | Built from DataMeet's assembly constituency data | DataMeet ನ ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರ ದತ್ತಾಂಶದಿಂದ ನಿರ್ಮಿಸಲಾಗಿದೆ |
| `about.sources.lokSabha.licence` | Creative Commons Attribution 2.5 India (CC BY 2.5 IN) | Creative Commons Attribution 2.5 India (CC BY 2.5 IN) |
| `about.sources.lokSabha.changes` | Joined the 8 assembly constituencies that make up each Lok Sabha seat. | ಪ್ರತಿ ಲೋಕಸಭಾ ಕ್ಷೇತ್ರವನ್ನು ರೂಪಿಸುವ 8 ವಿಧಾನಸಭಾ ಕ್ಷೇತ್ರಗಳನ್ನು ಜೋಡಿಸಲಾಗಿದೆ. |
| `about.sources.baseMap.title` | Base map | ಹಿನ್ನೆಲೆ ನಕ್ಷೆ |
| `about.sources.baseMap.what` | Roads, towns and coastline behind the Explore map | ಅನ್ವೇಷಣೆ ನಕ್ಷೆಯ ಹಿನ್ನೆಲೆಯಲ್ಲಿರುವ ರಸ್ತೆಗಳು, ಊರುಗಳು ಮತ್ತು ಕರಾವಳಿ |
| `about.sources.baseMap.source` | OpenFreeMap © OpenMapTiles, data © OpenStreetMap contributors | OpenFreeMap © OpenMapTiles, data © OpenStreetMap contributors |
| `about.sources.baseMap.licence` | Free to use, no key or cookies; map data under the ODbL | ಉಚಿತವಾಗಿ ಬಳಸಬಹುದು, ಕೀ ಅಥವಾ ಕುಕೀಗಳಿಲ್ಲ; ನಕ್ಷೆಯ ದತ್ತಾಂಶ ODbL ಅಡಿಯಲ್ಲಿ |
| `about.sources.baseMap.changes` | Nothing. Map tiles load from OpenFreeMap's servers, which say they keep no IP addresses in their access logs. | ಏನೂ ಇಲ್ಲ. ನಕ್ಷೆಯ ಟೈಲ್‌ಗಳು OpenFreeMap ಸರ್ವರ್‌ಗಳಿಂದ ಲೋಡ್ ಆಗುತ್ತವೆ; ತಮ್ಮ ಲಾಗ್‌ಗಳಲ್ಲಿ IP ವಿಳಾಸಗಳನ್ನು ಇಡುವುದಿಲ್ಲ ಎಂದು ಅವರು ಹೇಳುತ್ತಾರೆ. |
| `about.sources.pin.title` | PIN codes and post offices | ಪಿನ್ ಕೋಡ್‌ಗಳು ಮತ್ತು ಅಂಚೆ ಕಚೇರಿಗಳು |
| `about.sources.pin.what` | Karnataka's post offices and their PIN codes, for the PIN code search. Searches happen in your browser and are never sent, saved or tracked. | ಪಿನ್ ಕೋಡ್ ಹುಡುಕಾಟಕ್ಕಾಗಿ ಕರ್ನಾಟಕದ ಅಂಚೆ ಕಚೇರಿಗಳು ಮತ್ತು ಅವುಗಳ ಪಿನ್ ಕೋಡ್‌ಗಳು. ಹುಡುಕಾಟಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಡೆಯುತ್ತವೆ; ಅವನ್ನು ಎಂದಿಗೂ ಕಳುಹಿಸುವುದಿಲ್ಲ, ಉಳಿಸುವುದಿಲ್ಲ ಅಥವಾ ಟ್ರ್ಯಾಕ್ ಮಾಡುವುದಿಲ್ಲ. |
| `about.sources.pin.source` | India Post (Department of Posts), All India Pincode Directory, on data.gov.in | ಇಂಡಿಯಾ ಪೋಸ್ಟ್ (ಅಂಚೆ ಇಲಾಖೆ), All India Pincode Directory, data.gov.in ನಲ್ಲಿ |
| `about.sources.pin.licence` | Government Open Data License – India (GODL) | Government Open Data License – India (GODL) |
| `about.sources.pin.changes` | Kept only Karnataka's post offices, exactly as India Post lists them. Matched each office's location to a constituency, using it only if it lies in (or within 10 km of) the district India Post gives for that office; nothing is guessed. | ಇಂಡಿಯಾ ಪೋಸ್ಟ್ ಪಟ್ಟಿ ಮಾಡಿರುವಂತೆಯೇ ಕರ್ನಾಟಕದ ಅಂಚೆ ಕಚೇರಿಗಳನ್ನು ಮಾತ್ರ ಉಳಿಸಿಕೊಳ್ಳಲಾಗಿದೆ. ಪ್ರತಿ ಕಚೇರಿಯ ಸ್ಥಳವನ್ನು ಕ್ಷೇತ್ರಕ್ಕೆ ಹೊಂದಿಸಲಾಗಿದೆ — ಆ ಸ್ಥಳ ಇಂಡಿಯಾ ಪೋಸ್ಟ್ ನೀಡಿರುವ ಜಿಲ್ಲೆಯೊಳಗೆ (ಅಥವಾ ಅದರಿಂದ 10 ಕಿ.ಮೀ. ಒಳಗೆ) ಇದ್ದರೆ ಮಾತ್ರ; ಏನನ್ನೂ ಊಹಿಸಿಲ್ಲ. |
| `about.sources.results.title` | Election results | ಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳು |
| `about.sources.results.what` | Current MLAs (2023 election and later by-elections) and MPs (2024 election) | ಈಗಿನ ಶಾಸಕರು (2023 ರ ಚುನಾವಣೆ ಮತ್ತು ನಂತರದ ಉಪಚುನಾವಣೆಗಳು) ಮತ್ತು ಸಂಸದರು (2024 ರ ಚುನಾವಣೆ) |
| `about.sources.results.source` | Election Commission of India | ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ |
| `about.sources.results.licence` | Official public results, credited to ECI and linked to its source; see ECI's terms | ಅಧಿಕೃತ ಸಾರ್ವಜನಿಕ ಫಲಿತಾಂಶಗಳು, ECI ಗೆ ಮನ್ನಣೆ ನೀಡಿ ಅದರ ಮೂಲಕ್ಕೆ ಲಿಂಕ್ ಮಾಡಲಾಗಿದೆ; ECI ಯ ನಿಯಮಗಳನ್ನು ನೋಡಿ |
| `about.sources.results.changes` | Copied only names, parties, votes and margins, and checked them against a second ECI source. Every result shows its source and date. | ಹೆಸರುಗಳು, ಪಕ್ಷಗಳು, ಮತಗಳು ಮತ್ತು ಅಂತರಗಳನ್ನು ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ, ಮತ್ತು ಅವುಗಳನ್ನು ಇನ್ನೊಂದು ECI ಮೂಲದೊಂದಿಗೆ ಹೋಲಿಸಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಪ್ರತಿ ಫಲಿತಾಂಶವೂ ಅದರ ಮೂಲ ಮತ್ತು ದಿನಾಂಕವನ್ನು ತೋರಿಸುತ್ತದೆ. |
| `about.sources.kannadaNames.title` | Kannada constituency names | ಕ್ಷೇತ್ರಗಳ ಕನ್ನಡ ಹೆಸರುಗಳು |
| `about.sources.kannadaNames.what` | The Kannada names of the 224 assembly and 28 Lok Sabha constituencies, shown on Kannada pages | 224 ವಿಧಾನಸಭಾ ಮತ್ತು 28 ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳ ಕನ್ನಡ ಹೆಸರುಗಳು, ಕನ್ನಡ ಪುಟಗಳಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ |
| `about.sources.kannadaNames.source` | Written for this site, not official (needs review) | ಈ ತಾಣಕ್ಕಾಗಿ ಬರೆದದ್ದು, ಅಧಿಕೃತವಲ್ಲ (ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ) |
| `about.sources.kannadaNames.licence` | Part of this site's open data | ಈ ತಾಣದ ಮುಕ್ತ ದತ್ತಾಂಶದ ಭಾಗ |
| `about.sources.kannadaNames.changes` | No official Kannada list could be downloaded, so these were written for this site and compared with Wikidata (CC0). The official English name (ECI) is always shown next to them. People's names are never translated. | ಯಾವುದೇ ಅಧಿಕೃತ ಕನ್ನಡ ಪಟ್ಟಿಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಈ ಹೆಸರುಗಳನ್ನು ಈ ತಾಣಕ್ಕಾಗಿ ಬರೆದು Wikidata (CC0) ಜೊತೆ ಹೋಲಿಸಲಾಗಿದೆ. ಅಧಿಕೃತ ಇಂಗ್ಲಿಷ್ ಹೆಸರನ್ನು (ಚುನಾವಣಾ ಆಯೋಗ) ಯಾವಾಗಲೂ ಜೊತೆಯಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ. ವ್ಯಕ್ತಿಗಳ ಹೆಸರುಗಳನ್ನು ಎಂದಿಗೂ ಅನುವಾದಿಸುವುದಿಲ್ಲ. |
| `about.boundariesNote` | Boundaries are simplified and for illustration only. They are not an official or legal map. You can {link} and read exactly how they were made. | ಗಡಿಗಳನ್ನು ಸರಳಗೊಳಿಸಲಾಗಿದೆ ಮತ್ತು ಕೇವಲ ಉದಾಹರಣೆಗಾಗಿ ತೋರಿಸಲಾಗಿದೆ. ಇದು ಅಧಿಕೃತ ಅಥವಾ ಕಾನೂನುಬದ್ಧ ನಕ್ಷೆಯಲ್ಲ. ನೀವು {link}, ಮತ್ತು ಅವುಗಳನ್ನು ಹೇಗೆ ಮಾಡಲಾಯಿತು ಎಂಬುದನ್ನು ನಿಖರವಾಗಿ ಓದಬಹುದು. |
| `about.boundariesLink` | download our data files | ನಮ್ಮ ದತ್ತಾಂಶ ಫೈಲ್‌ಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು |
| `about.checksHeading` | How we check the data | ದತ್ತಾಂಶವನ್ನು ಹೇಗೆ ಪರಿಶೀಲಿಸುತ್ತೇವೆ |
| `about.checkSourceTitle` | A source on every result | ಪ್ರತಿ ಫಲಿತಾಂಶಕ್ಕೂ ಮೂಲ |
| `about.checkSourceText` | Each MLA and MP result links to the Election Commission page or file it came from, with its date. If something isn't in our verified data, we say so instead of guessing. | ಪ್ರತಿ ಶಾಸಕರ ಮತ್ತು ಸಂಸದರ ಫಲಿತಾಂಶದ ಜೊತೆ ಅದು ಬಂದ ಚುನಾವಣಾ ಆಯೋಗದ ಪುಟ ಅಥವಾ ಫೈಲ್‌ನ ಲಿಂಕ್ ಮತ್ತು ದಿನಾಂಕವಿದೆ. ನಮ್ಮ ಪರಿಶೀಲಿತ ದತ್ತಾಂಶದಲ್ಲಿ ಇಲ್ಲದಿದ್ದರೆ, ಊಹಿಸದೆ ಅದನ್ನು ಹಾಗೆಯೇ ಹೇಳುತ್ತೇವೆ. |
| `about.checkAutoTitle` | Automated checks | ಸ್ವಯಂಚಾಲಿತ ಪರಿಶೀಲನೆಗಳು |
| `about.checkAutoText` | Checks run before changes are published. For example, all 224 assembly and 28 Lok Sabha constituencies must be there, every result must have a source and date, and party totals must add up. Charts are counted from the data, never typed by hand. | ಬದಲಾವಣೆಗಳನ್ನು ಪ್ರಕಟಿಸುವ ಮೊದಲು ಪರಿಶೀಲನೆ ನಡೆಯುತ್ತದೆ. ಉದಾಹರಣೆಗೆ, ಎಲ್ಲಾ 224 ವಿಧಾನಸಭಾ ಮತ್ತು 28 ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳು ಇರಬೇಕು, ಪ್ರತಿ ಫಲಿತಾಂಶಕ್ಕೂ ಮೂಲ ಮತ್ತು ದಿನಾಂಕ ಇರಬೇಕು, ಪಕ್ಷಗಳ ಒಟ್ಟು ಸರಿಹೊಂದಬೇಕು. ಚಾರ್ಟ್‌ಗಳ ಸಂಖ್ಯೆಗಳನ್ನು ದತ್ತಾಂಶದಿಂದಲೇ ಎಣಿಸಲಾಗುತ್ತದೆ, ಕೈಯಿಂದ ಬರೆಯುವುದಿಲ್ಲ. |
| `about.checkByTitle` | By-election updates | ಉಪಚುನಾವಣೆಯ ನವೀಕರಣಗಳು |
| `about.checkByText` | When a by-election changes who represents a seat, the new result is added next to the 2023 one. So far {n} by-election results are included. We last checked the Election Commission for new results in {month} {year}. | ಉಪಚುನಾವಣೆಯಿಂದ ಒಂದು ಕ್ಷೇತ್ರದ ಪ್ರತಿನಿಧಿ ಬದಲಾದಾಗ, 2023 ರ ಫಲಿತಾಂಶದ ಜೊತೆ ಹೊಸ ಫಲಿತಾಂಶವನ್ನು ಸೇರಿಸಲಾಗುತ್ತದೆ. ಇಲ್ಲಿಯವರೆಗೆ {n} ಉಪಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ. ಹೊಸ ಫಲಿತಾಂಶಗಳಿಗಾಗಿ ಚುನಾವಣಾ ಆಯೋಗದ ತಾಣವನ್ನು ಕೊನೆಯ ಬಾರಿ ಪರಿಶೀಲಿಸಿದ್ದು: {month} {year}. |
| `about.limitsText` | Mistakes are still possible. For anything official, please use the Election Commission's own website. | ಆದರೂ ತಪ್ಪುಗಳು ಇರಬಹುದು. ಅಧಿಕೃತ ಮಾಹಿತಿಗಾಗಿ ದಯವಿಟ್ಟು ಚುನಾವಣಾ ಆಯೋಗದ ತಾಣವನ್ನೇ ನೋಡಿ. |
| `about.privacyHeading` | Your privacy | ನಿಮ್ಮ ಗೌಪ್ಯತೆ |
| `about.privacyPoints.accounts` | **No accounts, no tracking.** There is nothing to sign up for, and the site uses no cookies, adverts or analytics. | **ಖಾತೆಗಳಿಲ್ಲ, ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ.** ನೋಂದಣಿ ಬೇಕಿಲ್ಲ; ಈ ತಾಣ ಕುಕೀಗಳು, ಜಾಹೀರಾತುಗಳು ಅಥವಾ ಬಳಕೆಯ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಬಳಸುವುದಿಲ್ಲ. |
| `about.privacyPoints.searches` | **Searches stay with you.** Names and PIN codes you type are looked up inside your browser and never sent to us. | **ಹುಡುಕಾಟಗಳು ನಿಮ್ಮಲ್ಲೇ ಉಳಿಯುತ್ತವೆ.** ನೀವು ಟೈಪ್ ಮಾಡುವ ಹೆಸರು ಮತ್ತು ಪಿನ್ ಕೋಡ್‌ಗಳನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಹುಡುಕಲಾಗುತ್ತದೆ; ನಮಗೆ ಕಳುಹಿಸುವುದಿಲ್ಲ. |
| `about.privacyPoints.stored` | **Two things are saved, only in your browser:** your language choice, and your answers in the daily game (for your score and streak). Clearing this site's data in your browser removes both. | **ಎರಡು ವಿಷಯಗಳನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಸಲಾಗುತ್ತದೆ:** ನಿಮ್ಮ ಭಾಷೆಯ ಆಯ್ಕೆ, ಮತ್ತು ದಿನದ ಆಟದ ನಿಮ್ಮ ಉತ್ತರಗಳು (ಅಂಕ ಮತ್ತು ಸತತ ಆಟದ ದಿನಗಳಿಗಾಗಿ). ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಈ ತಾಣದ ದತ್ತಾಂಶವನ್ನು ಅಳಿಸಿದರೆ ಎರಡೂ ಹೋಗುತ್ತವೆ. |
| `about.privacyPoints.services` | **What other services can see:** like any website, our hosting company, Vercel, receives your IP address and the page you ask for in order to send it to you. The interactive map loads its background from OpenFreeMap in the same way. | **ಬೇರೆ ಸೇವೆಗಳಿಗೆ ಏನು ಕಾಣಿಸುತ್ತದೆ:** ಯಾವುದೇ ವೆಬ್‌ಸೈಟ್‌ನಂತೆ, ಪುಟವನ್ನು ನಿಮಗೆ ಕಳುಹಿಸಲು ನಮ್ಮ ಹೋಸ್ಟಿಂಗ್ ಕಂಪನಿ Vercel ಗೆ ನಿಮ್ಮ IP ವಿಳಾಸ ಮತ್ತು ನೀವು ಕೇಳಿದ ಪುಟ ತಿಳಿಯುತ್ತದೆ. ಸಂವಾದಾತ್ಮಕ ನಕ್ಷೆಯ ಹಿನ್ನೆಲೆ ಅದೇ ರೀತಿ OpenFreeMap ನಿಂದ ಲೋಡ್ ಆಗುತ್ತದೆ. |
| `about.privacyMore` | Our {link} page explains how we protect the data and the site. | ದತ್ತಾಂಶ ಮತ್ತು ತಾಣವನ್ನು ಹೇಗೆ ರಕ್ಷಿಸುತ್ತೇವೆ ಎಂಬುದನ್ನು ನಮ್ಮ {link} ಪುಟ ವಿವರಿಸುತ್ತದೆ. |
| `about.reportHeading` | Report an error | ತಪ್ಪನ್ನು ವರದಿ ಮಾಡಿ |
| `about.reportText` | Found a wrong name, number or translation? Please tell us which constituency or page it is on, what it should say and, if you can, a link to an official source. | ಹೆಸರು, ಸಂಖ್ಯೆ ಅಥವಾ ಅನುವಾದ ತಪ್ಪಾಗಿದೆಯೇ? ಅದು ಯಾವ ಕ್ಷೇತ್ರ ಅಥವಾ ಪುಟದಲ್ಲಿದೆ, ಸರಿಯಾದದ್ದು ಏನು ಎಂದು ತಿಳಿಸಿ. ಸಾಧ್ಯವಾದರೆ ಅಧಿಕೃತ ಮೂಲದ ಲಿಂಕ್ ಕೂಡ ಕಳುಹಿಸಿ. |
| `about.reportEmail` | Send an email | ಇಮೇಲ್ ಕಳುಹಿಸಿ |
| `about.reportSubject` | Error on State Karnataka | State Karnataka ತಾಣದಲ್ಲಿ ತಪ್ಪು |
| `about.reportGithub` | Report it on GitHub | GitHub ನಲ್ಲಿ ವರದಿ ಮಾಡಿ |
| `about.reportGithubNote` | Reports on GitHub are public. The map's details panel also has a “Report an error” link that fills in the constituency for you. | GitHub ನಲ್ಲಿನ ವರದಿಗಳು ಎಲ್ಲರಿಗೂ ಕಾಣಿಸುತ್ತವೆ. ನಕ್ಷೆಯ ವಿವರಗಳಲ್ಲೂ “ತಪ್ಪನ್ನು ವರದಿ ಮಾಡಿ” ಲಿಂಕ್ ಇದೆ; ಅದು ಕ್ಷೇತ್ರದ ಹೆಸರನ್ನು ತಾನಾಗಿ ತುಂಬುತ್ತದೆ. |
| `about.whoHeading` | Who built this | ಇದನ್ನು ಯಾರು ನಿರ್ಮಿಸಿದರು |
| `about.whoText` | Built by {name}, an MSc Cyber Security student at the University of Surrey, using Next.js and Claude Code, with security designed in from the start. | ಯುನಿವರ್ಸಿಟಿ ಆಫ್ ಸರ್ರೆಯಲ್ಲಿ MSc ಸೈಬರ್ ಸೆಕ್ಯುರಿಟಿ ವಿದ್ಯಾರ್ಥಿ {name} ಅವರು Next.js ಮತ್ತು Claude Code ಬಳಸಿ, ಮೊದಲಿನಿಂದಲೇ ಭದ್ರತೆಯನ್ನು ಗಮನದಲ್ಲಿಟ್ಟುಕೊಂಡು ಇದನ್ನು ನಿರ್ಮಿಸಿದ್ದಾರೆ. |
| `about.code` | View the code on GitHub | GitHub ನಲ್ಲಿ ಕೋಡ್ ನೋಡಿ |
| `about.disclaimerHeading` | Disclaimer | ಹಕ್ಕು ನಿರಾಕರಣೆ |
| `about.disclaimerText` | An independent, non-partisan learning project. Not affiliated with the Election Commission of India, any political party, or State (state.com). | ಇದು ಸ್ವತಂತ್ರ, ಪಕ್ಷಾತೀತ ಕಲಿಕಾ ಯೋಜನೆ. ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ, ಯಾವುದೇ ರಾಜಕೀಯ ಪಕ್ಷ ಅಥವಾ State (state.com) ಜೊತೆ ಇದಕ್ಕೆ ಯಾವುದೇ ಸಂಬಂಧವಿಲ್ಲ. |

## security

| ID | English | ಕನ್ನಡ |
| --- | --- | --- |
| `security.metaTitle` | Security & Data | ಭದ್ರತೆ ಮತ್ತು ದತ್ತಾಂಶ |
| `security.metaDescription` | What State Karnataka protects, the main threats, the controls used against them, the risks that remain, and how to report a security problem. | State Karnataka ಏನನ್ನು ರಕ್ಷಿಸುತ್ತದೆ, ಮುಖ್ಯ ಅಪಾಯಗಳು, ಅವುಗಳ ವಿರುದ್ಧದ ಕ್ರಮಗಳು, ಉಳಿದಿರುವ ಅಪಾಯಗಳು ಮತ್ತು ಭದ್ರತಾ ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡುವ ಬಗೆ. |
| `security.heading` | Security & Data | ಭದ್ರತೆ ಮತ್ತು ದತ್ತಾಂಶ |
| `security.intro` | This site tells you who represents you, so you need to be able to trust it. This page explains in plain language what we protect, what could go wrong, what we do about it, and what we can't promise. | ನಿಮ್ಮನ್ನು ಯಾರು ಪ್ರತಿನಿಧಿಸುತ್ತಾರೆ ಎಂದು ಈ ತಾಣ ತಿಳಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ನೀವು ಇದನ್ನು ನಂಬುವಂತಿರಬೇಕು. ನಾವು ಏನನ್ನು ರಕ್ಷಿಸುತ್ತೇವೆ, ಏನು ತಪ್ಪಾಗಬಹುದು, ಅದಕ್ಕೆ ಏನು ಮಾಡುತ್ತೇವೆ ಮತ್ತು ಯಾವುದರ ಭರವಸೆ ನೀಡಲಾಗದು ಎಂಬುದನ್ನು ಈ ಪುಟ ಸರಳವಾಗಿ ವಿವರಿಸುತ್ತದೆ. |
| `security.reviewed` | The facts on this page were last checked on {day} {month} {year}. | ಈ ಪುಟದ ಮಾಹಿತಿಯನ್ನು ಕೊನೆಯ ಬಾರಿ ಪರಿಶೀಲಿಸಿದ್ದು: {day} {month} {year}. |
| `security.protectHeading` | What we protect | ನಾವು ಏನನ್ನು ರಕ್ಷಿಸುತ್ತೇವೆ |
| `security.protect.data.title` | Accurate election data | ನಿಖರವಾದ ಚುನಾವಣಾ ದತ್ತಾಂಶ |
| `security.protect.data.text` | Names, parties, votes and margins should match what the Election Commission of India (ECI) published. | ಹೆಸರುಗಳು, ಪಕ್ಷಗಳು, ಮತಗಳು ಮತ್ತು ಅಂತರಗಳು ಭಾರತ ಚುನಾವಣಾ ಆಯೋಗ (ECI) ಪ್ರಕಟಿಸಿದ್ದಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗಬೇಕು. |
| `security.protect.privacy.title` | Your privacy | ನಿಮ್ಮ ಗೌಪ್ಯತೆ |
| `security.protect.privacy.text` | Looking up your MLA or MP should not mean giving away anything about yourself. | ನಿಮ್ಮ ಶಾಸಕರು ಅಥವಾ ಸಂಸದರನ್ನು ಹುಡುಕಲು ನಿಮ್ಮ ಬಗ್ಗೆ ಯಾವ ಮಾಹಿತಿಯನ್ನೂ ಕೊಡಬೇಕಾಗಬಾರದು. |
| `security.protect.trust.title` | A site that works and can be trusted | ಕೆಲಸ ಮಾಡುವ, ನಂಬಬಹುದಾದ ತಾಣ |
| `security.protect.trust.text` | The site should be there when you need it, and show only what we put there. | ನಿಮಗೆ ಬೇಕಾದಾಗ ತಾಣ ಲಭ್ಯವಿರಬೇಕು, ಮತ್ತು ನಾವು ಹಾಕಿದ್ದನ್ನು ಮಾತ್ರ ತೋರಿಸಬೇಕು. |
| `security.threatsHeading` | What could go wrong | ಏನು ತಪ್ಪಾಗಬಹುದು |
| `security.threatsIntro` | Security people call this a threat model: a list of what might go wrong, and what is done about each one. These are the main threats to a site like this. | ಭದ್ರತಾ ತಜ್ಞರು ಇದನ್ನು “threat model” ಎನ್ನುತ್ತಾರೆ: ಏನು ತಪ್ಪಾಗಬಹುದು ಮತ್ತು ಪ್ರತಿಯೊಂದಕ್ಕೂ ಏನು ಮಾಡಲಾಗಿದೆ ಎಂಬುದರ ಪಟ್ಟಿ. ಇಂತಹ ತಾಣಕ್ಕೆ ಇರುವ ಮುಖ್ಯ ಅಪಾಯಗಳು ಇವು. |
| `security.couldHappen` | What could happen: | ಏನಾಗಬಹುದು: |
| `security.whatWeDo` | What we do: | ನಾವು ಏನು ಮಾಡುತ್ತೇವೆ: |
| `security.threats.tampering.title` | Someone tampers with the data | ಯಾರಾದರೂ ದತ್ತಾಂಶವನ್ನು ತಿದ್ದುವುದು |
| `security.threats.tampering.risk` | Someone changes a name, a party or a margin. | ಯಾರಾದರೂ ಹೆಸರು, ಪಕ್ಷ ಅಥವಾ ಅಂತರವನ್ನು ಬದಲಾಯಿಸಬಹುದು. |
| `security.threats.tampering.controls.1` | Visitors can't change anything: the site has no login, no admin page and no database. | ಭೇಟಿ ನೀಡುವವರು ಏನನ್ನೂ ಬದಲಾಯಿಸಲು ಆಗುವುದಿಲ್ಲ: ತಾಣದಲ್ಲಿ ಲಾಗಿನ್, ನಿರ್ವಾಹಕ ಪುಟ ಅಥವಾ ಡೇಟಾಬೇಸ್ ಇಲ್ಲ. |
| `security.threats.tampering.controls.2` | Every change to the data is recorded in a public history on GitHub. | ದತ್ತಾಂಶದ ಪ್ರತಿಯೊಂದು ಬದಲಾವಣೆಯೂ GitHub ನಲ್ಲಿ ಎಲ್ಲರಿಗೂ ಕಾಣುವ ಇತಿಹಾಸದಲ್ಲಿ ದಾಖಲಾಗುತ್ತದೆ. |
| `security.threats.tampering.controls.3` | Automatic checks stop missing seats, missing sources and totals that don't add up. | ಕ್ಷೇತ್ರ ಅಥವಾ ಮೂಲ ಬಿಟ್ಟುಹೋಗಿದ್ದರೆ, ಅಥವಾ ಒಟ್ಟು ಸರಿಹೊಂದದಿದ್ದರೆ, ಸ್ವಯಂಚಾಲಿತ ಪರಿಶೀಲನೆಗಳು ಅದನ್ನು ತಡೆಯುತ್ತವೆ. |
| `security.threats.tampering.controls.4` | Every result links to its source, so anyone can compare the two. | ಪ್ರತಿ ಫಲಿತಾಂಶಕ್ಕೂ ಅದರ ಮೂಲದ ಲಿಂಕ್ ಇದೆ, ಆದ್ದರಿಂದ ಯಾರು ಬೇಕಾದರೂ ಹೋಲಿಸಿ ನೋಡಬಹುದು. |
| `security.threats.dependencies.title` | Harmful code in a package we use | ನಾವು ಬಳಸುವ ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ ಹಾನಿಕಾರಕ ಕೋಡ್ |
| `security.threats.dependencies.risk` | The site is built with software packages made by other people. One of them could have a security hole, or be taken over. | ಬೇರೆಯವರು ತಯಾರಿಸಿದ ಸಾಫ್ಟ್‌ವೇರ್ ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಬಳಸಿ ಈ ತಾಣವನ್ನು ನಿರ್ಮಿಸಲಾಗಿದೆ. ಅವುಗಳಲ್ಲಿ ಒಂದರಲ್ಲಿ ಭದ್ರತಾ ದೋಷ ಇರಬಹುದು, ಅಥವಾ ಅದು ಬೇರೆಯವರ ವಶವಾಗಬಹುದು. |
| `security.threats.dependencies.controls.1` | We use few packages, and the exact version of each one is recorded. | ನಾವು ಕೆಲವೇ ಪ್ಯಾಕೇಜ್‌ಗಳನ್ನು ಬಳಸುತ್ತೇವೆ, ಮತ್ತು ಪ್ರತಿಯೊಂದರ ನಿಖರ ಆವೃತ್ತಿಯನ್ನು ದಾಖಲಿಸಲಾಗಿದೆ. |
| `security.threats.dependencies.controls.2` | Dependabot warns us about known security holes and suggests updates. | ತಿಳಿದಿರುವ ಭದ್ರತಾ ದೋಷಗಳ ಬಗ್ಗೆ Dependabot ಎಚ್ಚರಿಸುತ್ತದೆ ಮತ್ತು ನವೀಕರಣಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ. |
| `security.threats.dependencies.controls.3` | Updates must pass the same checks as any other change. | ಬೇರೆ ಯಾವುದೇ ಬದಲಾವಣೆಯಂತೆ, ನವೀಕರಣಗಳೂ ಅದೇ ಪರಿಶೀಲನೆಗಳಲ್ಲಿ ಉತ್ತೀರ್ಣವಾಗಬೇಕು. |
| `security.threats.xss.title` | Harmful scripts on our pages (XSS) | ನಮ್ಮ ಪುಟಗಳಲ್ಲಿ ಹಾನಿಕಾರಕ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳು (XSS) |
| `security.threats.xss.risk` | An attacker gets their own code to run in your browser as if it were part of this site. This is called cross-site scripting. | ದಾಳಿಕೋರರ ಕೋಡ್ ಈ ತಾಣದ ಭಾಗವೆಂಬಂತೆ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಓಡಬಹುದು. ಇದನ್ನು “cross-site scripting” ಎನ್ನುತ್ತಾರೆ. |
| `security.threats.xss.controls.1` | What you type is only compared with our own lists. It is never treated as code. | ನೀವು ಟೈಪ್ ಮಾಡಿದ್ದನ್ನು ನಮ್ಮ ಪಟ್ಟಿಗಳೊಂದಿಗೆ ಹೋಲಿಸಲಾಗುತ್ತದೆ ಅಷ್ಟೆ. ಅದನ್ನು ಎಂದಿಗೂ ಕೋಡ್ ಎಂದು ಪರಿಗಣಿಸುವುದಿಲ್ಲ. |
| `security.threats.xss.controls.2` | Your browser is told to refuse scripts from any other website. | ಬೇರೆ ಯಾವುದೇ ವೆಬ್‌ಸೈಟ್‌ನ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳನ್ನು ನಿರಾಕರಿಸುವಂತೆ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ. |
| `security.threats.xss.controls.3` | CodeQL scans our code for this kind of mistake. | ಇಂತಹ ತಪ್ಪುಗಳಿಗಾಗಿ CodeQL ನಮ್ಮ ಕೋಡ್ ಅನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ. |
| `security.threats.accounts.title` | A hijacked GitHub or Vercel account | GitHub ಅಥವಾ Vercel ಖಾತೆ ಬೇರೆಯವರ ಕೈಸೇರುವುದು |
| `security.threats.accounts.risk` | GitHub holds our code and Vercel publishes the site. Someone who got into either account could change what you see. | GitHub ನಲ್ಲಿ ನಮ್ಮ ಕೋಡ್ ಇದೆ, Vercel ತಾಣವನ್ನು ಪ್ರಕಟಿಸುತ್ತದೆ. ಇವುಗಳಲ್ಲಿ ಯಾವುದೇ ಖಾತೆಗೆ ಬೇರೆಯವರು ಪ್ರವೇಶಿಸಿದರೆ, ನಿಮಗೆ ಕಾಣುವುದನ್ನು ಬದಲಾಯಿಸಬಹುದು. |
| `security.threats.accounts.controls.1` | Both accounts have two-factor authentication: a password alone is not enough to sign in. | ಎರಡೂ ಖಾತೆಗಳಿಗೆ ಎರಡು ಹಂತದ ದೃಢೀಕರಣವಿದೆ: ಪ್ರವೇಶಿಸಲು ಪಾಸ್‌ವರ್ಡ್ ಮಾತ್ರ ಸಾಲದು. |
| `security.threats.accounts.controls.2` | The version of the code that goes live is protected, as explained below. | ಪ್ರಕಟವಾಗುವ ಕೋಡ್‌ನ ಆವೃತ್ತಿಗೆ ರಕ್ಷಣೆಯಿದೆ; ಅದನ್ನು ಕೆಳಗೆ ವಿವರಿಸಲಾಗಿದೆ. |
| `security.threats.accounts.controls.3` | The code and its history are public, so a change there can be seen by anyone. | ಕೋಡ್ ಮತ್ತು ಅದರ ಇತಿಹಾಸ ಸಾರ್ವಜನಿಕವಾಗಿವೆ, ಆದ್ದರಿಂದ ಅಲ್ಲಿನ ಬದಲಾವಣೆ ಯಾರಿಗೆ ಬೇಕಾದರೂ ಕಾಣುತ್ತದೆ. |
| `security.threats.copies.title` | Fake copies of this site | ಈ ತಾಣದ ನಕಲಿ ಪ್ರತಿಗಳು |
| `security.threats.copies.risk` | Someone copies the site to show false results or to trick people. | ಸುಳ್ಳು ಫಲಿತಾಂಶ ತೋರಿಸಲು ಅಥವಾ ಜನರನ್ನು ವಂಚಿಸಲು ಯಾರಾದರೂ ತಾಣವನ್ನು ನಕಲು ಮಾಡಬಹುದು. |
| `security.threats.copies.controls.1` | The only real address is {address}. Please check it before you trust a page. | ನಿಜವಾದ ವಿಳಾಸ ಒಂದೇ: {address}. ಪುಟವನ್ನು ನಂಬುವ ಮೊದಲು ದಯವಿಟ್ಟು ವಿಳಾಸವನ್ನು ನೋಡಿ. |
| `security.threats.copies.controls.2` | This site never asks you to sign in, pay or give personal details. A copy that does is fake. | ಈ ತಾಣ ಎಂದಿಗೂ ಲಾಗಿನ್, ಹಣ ಅಥವಾ ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ಕೇಳುವುದಿಲ್ಲ. ಹಾಗೆ ಕೇಳುವ ಪ್ರತಿ ನಕಲಿ. |
| `security.threats.copies.controls.3` | Browsers are told not to show our pages inside another website. | ನಮ್ಮ ಪುಟಗಳನ್ನು ಬೇರೆ ವೆಬ್‌ಸೈಟ್‌ನ ಒಳಗೆ ತೋರಿಸದಂತೆ ಬ್ರೌಸರ್‌ಗಳಿಗೆ ತಿಳಿಸಲಾಗುತ್ತದೆ. |
| `security.threats.misinformation.title` | Wrong data that spreads | ತಪ್ಪು ದತ್ತಾಂಶ ಹರಡುವುದು |
| `security.threats.misinformation.risk` | An honest mistake here could be shared widely as if it were true. | ಇಲ್ಲಿ ಆಗುವ ಒಂದು ಪ್ರಾಮಾಣಿಕ ತಪ್ಪು ಕೂಡ ನಿಜವೆಂಬಂತೆ ಎಲ್ಲೆಡೆ ಹರಡಬಹುದು. |
| `security.threats.misinformation.controls.1` | Election results come only from ECI's own results pages and reports, never from memory or guesses. | ಚುನಾವಣಾ ಫಲಿತಾಂಶಗಳನ್ನು ECI ಯ ಫಲಿತಾಂಶ ಪುಟಗಳು ಮತ್ತು ವರದಿಗಳಿಂದ ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ; ನೆನಪಿನಿಂದ ಅಥವಾ ಊಹೆಯಿಂದ ಅಲ್ಲ. |
| `security.threats.misinformation.controls.2` | Every result shows its source and date. | ಪ್ರತಿ ಫಲಿತಾಂಶವೂ ಅದರ ಮೂಲ ಮತ್ತು ದಿನಾಂಕವನ್ನು ತೋರಿಸುತ್ತದೆ. |
| `security.threats.misinformation.controls.3` | When we don't have something, we say so. | ನಮ್ಮಲ್ಲಿ ಮಾಹಿತಿ ಇಲ್ಲದಿದ್ದರೆ, ಅದನ್ನು ಹಾಗೆಯೇ ಹೇಳುತ್ತೇವೆ. |
| `security.threats.misinformation.controls.4` | Anyone can report an error, by email or on GitHub. | ಯಾರು ಬೇಕಾದರೂ ಇಮೇಲ್ ಅಥವಾ GitHub ಮೂಲಕ ತಪ್ಪನ್ನು ವರದಿ ಮಾಡಬಹುದು. |
| `security.controlsHeading` | Our security controls | ನಮ್ಮ ಭದ್ರತಾ ಕ್ರಮಗಳು |
| `security.controls.headers` | **Security headers.** With every page we send your browser a list of things to refuse. In December 2026 securityheaders.com graded them **A**. A stricter test, Mozilla's HTTP Observatory, gave **B+**; the reason is under “Risks we accept”. | **ಭದ್ರತಾ ಹೆಡರ್‌ಗಳು.** ಏನನ್ನು ನಿರಾಕರಿಸಬೇಕು ಎಂಬ ಪಟ್ಟಿಯನ್ನು ಪ್ರತಿ ಪುಟದ ಜೊತೆ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ಗೆ ಕಳುಹಿಸುತ್ತೇವೆ. ಡಿಸೆಂಬರ್ 2026 ರಲ್ಲಿ securityheaders.com ಇವುಗಳಿಗೆ **A** ಶ್ರೇಣಿ ನೀಡಿತು. ಇನ್ನೂ ಕಟ್ಟುನಿಟ್ಟಾದ ಪರೀಕ್ಷೆಯಾದ Mozilla ದ HTTP Observatory **B+** ನೀಡಿತು; ಅದರ ಕಾರಣ “ನಾವು ಒಪ್ಪಿಕೊಂಡಿರುವ ಅಪಾಯಗಳು” ವಿಭಾಗದಲ್ಲಿದೆ. |
| `security.controls.input` | **Only known values are accepted.** Constituency addresses are checked against our list of 224 assembly and 28 Lok Sabha seats. Anything else gets “not found”. | **ತಿಳಿದಿರುವ ಮೌಲ್ಯಗಳಿಗೆ ಮಾತ್ರ ಅವಕಾಶ.** ಕ್ಷೇತ್ರಗಳ ವಿಳಾಸಗಳನ್ನು 224 ವಿಧಾನಸಭಾ ಮತ್ತು 28 ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳ ನಮ್ಮ ಪಟ್ಟಿಯೊಂದಿಗೆ ಹೋಲಿಸಲಾಗುತ್ತದೆ. ಬೇರೆ ಯಾವುದೇ ವಿಳಾಸಕ್ಕೆ “ಸಿಗಲಿಲ್ಲ” ಎಂದು ತೋರಿಸಲಾಗುತ್ತದೆ. |
| `security.controls.noSecrets` | **No keys or passwords in the code.** The site doesn't need any, so there are none to steal. | **ಕೋಡ್‌ನಲ್ಲಿ ಕೀ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲ.** ತಾಣಕ್ಕೆ ಅವು ಬೇಕಿಲ್ಲ, ಆದ್ದರಿಂದ ಕದಿಯಲು ಏನೂ ಇಲ್ಲ. |
| `security.controls.secretScanning` | **Secret scanning and push protection.** GitHub looks for keys and passwords added by mistake, and blocks the kinds it recognises before they are uploaded. | **ರಹಸ್ಯ ಮಾಹಿತಿಯ ಪತ್ತೆ ಮತ್ತು ತಡೆ (secret scanning, push protection).** ತಪ್ಪಾಗಿ ಸೇರಿದ ಕೀ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು GitHub ಹುಡುಕುತ್ತದೆ, ಮತ್ತು ತಾನು ಗುರುತಿಸಬಲ್ಲವುಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಆಗುವ ಮೊದಲೇ ತಡೆಯುತ್ತದೆ. |
| `security.controls.scanners` | **Dependabot and CodeQL.** Dependabot watches the packages we use. CodeQL scans our own code when it changes, and every week. | **Dependabot ಮತ್ತು CodeQL.** Dependabot ನಾವು ಬಳಸುವ ಪ್ಯಾಕೇಜ್‌ಗಳ ಮೇಲೆ ಕಣ್ಣಿಡುತ್ತದೆ. ನಮ್ಮ ಕೋಡ್ ಬದಲಾದಾಗ ಮತ್ತು ಪ್ರತಿ ವಾರ CodeQL ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ. |
| `security.controls.checks` | **Automatic checks before a change goes live.** The data, code style, build and types must all pass first. | **ಬದಲಾವಣೆ ಪ್ರಕಟವಾಗುವ ಮೊದಲು ಸ್ವಯಂಚಾಲಿತ ಪರಿಶೀಲನೆ.** ದತ್ತಾಂಶ, ಕೋಡ್ ಶೈಲಿ, ನಿರ್ಮಾಣ (build) ಮತ್ತು ಟೈಪ್‌ಗಳ (types) ಪರಿಶೀಲನೆಗಳೆಲ್ಲವೂ ಮೊದಲು ಯಶಸ್ವಿಯಾಗಬೇಕು. |
| `security.controls.protectedMain` | **A protected main branch.** This is the version of the code that goes live. Changes to it must be proposed and pass the checks, and its history can't be deleted or rewritten. | **ರಕ್ಷಿತ ಮುಖ್ಯ ಶಾಖೆ (main branch).** ಪ್ರಕಟವಾಗುವ ಕೋಡ್‌ನ ಆವೃತ್ತಿ ಇದೇ. ಇದಕ್ಕೆ ಬದಲಾವಣೆಗಳನ್ನು ಮೊದಲು ಪ್ರಸ್ತಾಪಿಸಬೇಕು, ಅವು ಪರಿಶೀಲನೆಯಲ್ಲಿ ಉತ್ತೀರ್ಣವಾಗಬೇಕು. ಇದರ ಇತಿಹಾಸವನ್ನು ಅಳಿಸಲು ಅಥವಾ ತಿದ್ದಲು ಆಗುವುದಿಲ್ಲ. |
| `security.controls.data` | **Data checks and source links.** All 224 assembly and 28 Lok Sabha seats must be there, and every result must link to its source. | **ದತ್ತಾಂಶ ಪರಿಶೀಲನೆ ಮತ್ತು ಮೂಲದ ಲಿಂಕ್‌ಗಳು.** ಎಲ್ಲಾ 224 ವಿಧಾನಸಭಾ ಮತ್ತು 28 ಲೋಕಸಭಾ ಕ್ಷೇತ್ರಗಳು ಇರಬೇಕು, ಮತ್ತು ಪ್ರತಿ ಫಲಿತಾಂಶಕ್ಕೂ ಅದರ ಮೂಲದ ಲಿಂಕ್ ಇರಬೇಕು. |
| `security.controls.https` | **HTTPS everywhere.** The connection between you and the site is always encrypted. | **ಎಲ್ಲೆಡೆ HTTPS.** ನಿಮ್ಮ ಮತ್ತು ತಾಣದ ನಡುವಿನ ಸಂಪರ್ಕ ಯಾವಾಗಲೂ ಗೂಢಲಿಪಿಯಲ್ಲಿರುತ್ತದೆ (encrypted). |
| `security.controls.twoFactor` | **Two-factor authentication** on our GitHub and Vercel accounts, and on the email inbox that receives your reports. | ನಮ್ಮ GitHub ಮತ್ತು Vercel ಖಾತೆಗಳಿಗೆ ಹಾಗೂ ನಿಮ್ಮ ವರದಿಗಳು ಬರುವ ಇಮೇಲ್ ಖಾತೆಗೆ **ಎರಡು ಹಂತದ ದೃಢೀಕರಣ (two-factor authentication).** |
| `security.privacyHeading` | Privacy: what we don't collect | ಗೌಪ್ಯತೆ: ನಾವು ಏನನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ |
| `security.privacyContact` | **If you write to us,** we see your email address or GitHub name, and what you wrote. | **ನೀವು ನಮಗೆ ಬರೆದರೆ,** ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ಅಥವಾ GitHub ಹೆಸರು ಮತ್ತು ನೀವು ಬರೆದದ್ದು ನಮಗೆ ಕಾಣುತ್ತದೆ. |
| `security.risksHeading` | Risks we accept, and why | ನಾವು ಒಪ್ಪಿಕೊಂಡಿರುವ ಅಪಾಯಗಳು, ಮತ್ತು ಏಕೆ |
| `security.risksIntro` | No site is perfectly safe. We know about these risks and have decided to live with them for now. | ಯಾವ ತಾಣವೂ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತವಲ್ಲ. ಈ ಅಪಾಯಗಳು ನಮಗೆ ತಿಳಿದಿವೆ; ಸದ್ಯಕ್ಕೆ ಇವುಗಳನ್ನು ಒಪ್ಪಿಕೊಳ್ಳಲು ನಿರ್ಧರಿಸಿದ್ದೇವೆ. |
| `security.risks.inline` | **Small scripts inside our own pages are allowed.** The tool we build with, Next.js, needs them. Blocking them would mean making every page again for each visit, which is slower. We accept this because nothing a visitor types is written into those pages, and extra protection switches on once a page has loaded. | **ನಮ್ಮದೇ ಪುಟಗಳೊಳಗಿನ ಸಣ್ಣ ಸ್ಕ್ರಿಪ್ಟ್‌ಗಳಿಗೆ ಅವಕಾಶವಿದೆ.** ನಾವು ಬಳಸುವ Next.js ಗೆ ಅವು ಬೇಕು. ಅವುಗಳನ್ನು ತಡೆಯಲು ಪ್ರತಿ ಭೇಟಿಗೂ ಪುಟವನ್ನು ಹೊಸದಾಗಿ ತಯಾರಿಸಬೇಕು, ಅದು ನಿಧಾನ. ಭೇಟಿ ನೀಡುವವರು ಟೈಪ್ ಮಾಡುವ ಏನನ್ನೂ ಆ ಪುಟಗಳಲ್ಲಿ ಬರೆಯುವುದಿಲ್ಲ, ಮತ್ತು ಪುಟ ಲೋಡ್ ಆದ ನಂತರ ಹೆಚ್ಚುವರಿ ರಕ್ಷಣೆ ಆರಂಭವಾಗುತ್ತದೆ; ಆದ್ದರಿಂದ ಇದನ್ನು ಒಪ್ಪಿಕೊಂಡಿದ್ದೇವೆ. |
| `security.risks.onePerson` | **One person runs this site.** Nobody else has to approve a change, and the owner could turn the protections off. A second reviewer would be safer, but this is a small learning project. | **ಈ ತಾಣವನ್ನು ಒಬ್ಬರೇ ನಡೆಸುತ್ತಾರೆ.** ಬದಲಾವಣೆಗೆ ಬೇರೆಯವರ ಒಪ್ಪಿಗೆ ಬೇಕಿಲ್ಲ, ಮತ್ತು ಮಾಲೀಕರು ರಕ್ಷಣೆಗಳನ್ನು ಆಫ್ ಮಾಡಬಹುದು. ಇನ್ನೊಬ್ಬರು ಪರಿಶೀಲಿಸಿದರೆ ಹೆಚ್ಚು ಸುರಕ್ಷಿತ, ಆದರೆ ಇದು ಒಂದು ಸಣ್ಣ ಕಲಿಕಾ ಯೋಜನೆ. |
| `security.risks.mistakes` | **Checks can't catch every mistake.** A wrong name that looks right could still get through, and new results are added by hand, so they can be late. For anything official, please use ECI's own website. | **ಪರಿಶೀಲನೆಗಳಿಗೆ ಎಲ್ಲಾ ತಪ್ಪುಗಳೂ ಸಿಗುವುದಿಲ್ಲ.** ಸರಿಯೆಂಬಂತೆ ಕಾಣುವ ತಪ್ಪು ಹೆಸರು ತಪ್ಪಿಸಿಕೊಳ್ಳಬಹುದು. ಹೊಸ ಫಲಿತಾಂಶಗಳನ್ನು ಕೈಯಾರೆ ಸೇರಿಸುವುದರಿಂದ ತಡವಾಗಬಹುದು. ಅಧಿಕೃತ ಮಾಹಿತಿಗಾಗಿ ದಯವಿಟ್ಟು ECI ಯ ತಾಣವನ್ನೇ ನೋಡಿ. |
| `security.risks.kannada` | **The Kannada needs review.** The Kannada constituency names are not official, and have not yet been reviewed by a Kannada speaker. The official English name is shown next to them. | **ಕನ್ನಡದ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ.** ಕ್ಷೇತ್ರಗಳ ಕನ್ನಡ ಹೆಸರುಗಳು ಅಧಿಕೃತವಲ್ಲ, ಮತ್ತು ಕನ್ನಡ ಬಲ್ಲವರು ಅವುಗಳನ್ನು ಇನ್ನೂ ಪರಿಶೀಲಿಸಿಲ್ಲ. ಅಧಿಕೃತ ಇಂಗ್ಲಿಷ್ ಹೆಸರನ್ನು ಅವುಗಳ ಜೊತೆಯಲ್ಲೇ ತೋರಿಸಲಾಗುತ್ತದೆ. |
| `security.risks.copies` | **We can't stop fake copies.** Our code and data are public so that anyone can check them, which also makes them easy to copy. | **ನಕಲಿ ಪ್ರತಿಗಳನ್ನು ನಾವು ತಡೆಯಲಾರೆವು.** ಯಾರು ಬೇಕಾದರೂ ಪರಿಶೀಲಿಸಲಿ ಎಂದು ನಮ್ಮ ಕೋಡ್ ಮತ್ತು ದತ್ತಾಂಶವನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ ಇಟ್ಟಿದ್ದೇವೆ; ಇದರಿಂದ ನಕಲು ಮಾಡುವುದೂ ಸುಲಭ. |
| `security.risks.services` | **We depend on other companies.** Vercel runs the site, GitHub holds the code and OpenFreeMap supplies the map background. If one has a problem, so might we. Running all of this ourselves would be harder to keep safe. | **ನಾವು ಬೇರೆ ಕಂಪನಿಗಳನ್ನು ಅವಲಂಬಿಸಿದ್ದೇವೆ.** Vercel ತಾಣವನ್ನು ನಡೆಸುತ್ತದೆ, GitHub ಕೋಡ್ ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆ, OpenFreeMap ನಕ್ಷೆಯ ಹಿನ್ನೆಲೆ ನೀಡುತ್ತದೆ. ಅವುಗಳಲ್ಲಿ ಸಮಸ್ಯೆಯಾದರೆ ನಮಗೂ ಆಗಬಹುದು. ಇದೆಲ್ಲವನ್ನೂ ನಾವೇ ನಡೆಸಿದರೆ ಸುರಕ್ಷಿತವಾಗಿಡುವುದು ಇನ್ನೂ ಕಷ್ಟ. |
| `security.risks.audit` | **No outside expert has audited the site.** The checks described here are our own and those of the tools we use. | **ಹೊರಗಿನ ತಜ್ಞರು ಈ ತಾಣವನ್ನು ಪರಿಶೀಲಿಸಿಲ್ಲ.** ಇಲ್ಲಿ ವಿವರಿಸಿರುವ ಪರಿಶೀಲನೆಗಳು ನಮ್ಮವು ಮತ್ತು ನಾವು ಬಳಸುವ ಉಪಕರಣಗಳವು. |
| `security.reportHeading` | Report a security problem | ಭದ್ರತಾ ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ |
| `security.reportText` | Please tell us privately, not in a public GitHub issue, so that it can be fixed before others learn about it. Say which page it is on and how to make it happen. We aim to reply within 7 days. | ಬೇರೆಯವರಿಗೆ ತಿಳಿಯುವ ಮೊದಲೇ ಸರಿಪಡಿಸಲು ಆಗುವಂತೆ, ದಯವಿಟ್ಟು ನಮಗೆ ಖಾಸಗಿಯಾಗಿ ತಿಳಿಸಿ; ಎಲ್ಲರಿಗೂ ಕಾಣುವ GitHub issue ನಲ್ಲಿ ಬರೆಯಬೇಡಿ. ಸಮಸ್ಯೆ ಯಾವ ಪುಟದಲ್ಲಿದೆ ಮತ್ತು ಅದು ಹೇಗೆ ಉಂಟಾಗುತ್ತದೆ ಎಂದು ತಿಳಿಸಿ. 7 ದಿನಗಳೊಳಗೆ ಉತ್ತರಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ. |
| `security.reportEmail` | Send an email | ಇಮೇಲ್ ಕಳುಹಿಸಿ |
| `security.reportSubject` | Security problem on State Karnataka | State Karnataka ತಾಣದಲ್ಲಿ ಭದ್ರತಾ ಸಮಸ್ಯೆ |
| `security.reportGithub` | Report privately on GitHub | GitHub ನಲ್ಲಿ ಖಾಸಗಿಯಾಗಿ ವರದಿ ಮಾಡಿ |
| `security.reportMore` | You can also read our {policy}, or {file}, a standard file that security researchers look for. | ನಮ್ಮ {policy} ಮತ್ತು {file} ಫೈಲ್ ಅನ್ನೂ ನೋಡಬಹುದು; ಇದು ಭದ್ರತಾ ಸಂಶೋಧಕರು ಹುಡುಕುವ ಪ್ರಮಾಣಿತ ಫೈಲ್. |
| `security.reportPolicy` | security policy | ಭದ್ರತಾ ನೀತಿ |
| `security.reportData` | Found a wrong name or number instead? {link}. | ಹೆಸರು ಅಥವಾ ಸಂಖ್ಯೆ ತಪ್ಪಾಗಿದೆಯೇ? {link}. |
| `security.reportDataLink` | Report a data error | ದತ್ತಾಂಶದ ತಪ್ಪನ್ನು ವರದಿ ಮಾಡಿ |
