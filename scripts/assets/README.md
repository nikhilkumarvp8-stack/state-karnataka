# Font used to draw the names on the homepage map

`noto-sans-kannada.woff2` is **Noto Sans Kannada**, exactly as Google Fonts serves it
(the same file `next/font` downloads for the website). `npm run map:build` uses it to
draw the Kannada district names as shapes in `public/images/karnataka-map-labelled.svg`,
because an image file can't load web fonts. The font itself isn't inside the image.

- **Font:** Noto Sans Kannada
- **Copyright:** Copyright 2022 The Noto Project Authors (https://github.com/notofonts/kannada)
- **Licence:** SIL Open Font License, Version 1.1 — https://openfontlicense.org
  (free to use, change and share, including inside other files; it can't be sold on
  its own, and changed versions can't use the name "Noto")

An earlier version packed a cut-down font inside the image, but it was missing two vowel
marks, so names like ಕೋಲಾರ and ಮೈಸೂರು came out broken. Drawing shapes from the
complete font avoids that.
