# Font used inside the homepage map image

`noto-sans-kannada-500-map-names.woff2` is a cut-down copy of **Noto Sans Kannada**,
fixed at weight 500 and containing only the letters needed for the 31 district names.
`npm run map:build` packs it inside `public/images/karnataka-map-labelled.svg`, so the
map image shows the names in Noto Sans Kannada (an image file can't load web fonts).

- **Font:** Noto Sans Kannada, version 2.006
- **Copyright:** Copyright 2022 The Noto Project Authors (https://github.com/notofonts/kannada)
- **Licence:** SIL Open Font License, Version 1.1 — https://openfontlicense.org
  (free to use, change and share, including inside other files; it can't be sold on
  its own, and changed versions can't use the name "Noto")

## How it was made

From the Noto Sans Kannada file that `next/font` downloads (`.next/static/media`), using
[fonttools](https://github.com/fonttools/fonttools):

1. fixed the variable "weight" axis at 500 (`fontTools.varLib.instancer`)
2. kept only the glyphs needed to write the 31 Kannada district names, including
   joined letters (`fontTools.subset`, all layout features kept)
3. saved as WOFF2

If district names change, redo these steps with the new names.
