# The site's Kannada font

`noto-sans-kannada-1.woff2` is **Noto Sans Kannada**, exactly as Google Fonts serves it
(all weights in one file). It is used in two places:

- **On the website**, for every Kannada letter (`app/globals.css`). Kannada pages ask for
  it early (`app/[lang]/layout.tsx`), so the text doesn't jump when the font arrives.
- **By `npm run map:build`**, to draw the Kannada district names as shapes in
  `public/images/karnataka-map-labelled.svg`, because an image file can't load web fonts.

Browsers keep this file for a year. If it is ever replaced, give it a new number in its
name (`-2`) and change the name in `app/globals.css`, `lib/site.ts` and
`scripts/build-karnataka-map.mjs`.

- **Font:** Noto Sans Kannada
- **Copyright:** Copyright 2022 The Noto Project Authors (https://github.com/notofonts/kannada)
- **Licence:** SIL Open Font License, Version 1.1 — https://openfontlicense.org
  (free to use, change and share, including inside other files; it can't be sold on
  its own, and changed versions can't use the name "Noto")

An earlier version packed a cut-down font inside the map image, but it was missing two
vowel marks, so names like ಕೋಲಾರ and ಮೈಸೂರು came out broken. Drawing shapes from the
complete font avoids that.
