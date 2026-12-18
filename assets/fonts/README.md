# Fonts for the link-preview images

`Geist-ExtraBold.ttf` and `Geist-Medium.ttf` are used only to draw the share-preview
pictures (`app/**/opengraph-image.tsx`). The image generator can't read the site's
normal web font files, so these are plain TTF copies.

- **Font:** Geist (Latin letters only), fixed at weights 800 and 500
- **Copyright:** Copyright 2024 The Geist Project Authors (https://github.com/vercel/geist-font)
- **Licence:** SIL Open Font License, Version 1.1 — https://openfontlicense.org
- **Made from:** the Geist file that `next/font` downloads, with fontTools
  (`fontTools.varLib.instancer`)
