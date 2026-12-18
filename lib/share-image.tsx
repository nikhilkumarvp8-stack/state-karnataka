import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";

// Draws the picture shown when a link is shared on WhatsApp, LinkedIn, X, etc.
// (an "Open Graph image"). Used by app/opengraph-image.tsx for the whole site and
// app/explore/[slug]/opengraph-image.tsx for each constituency.
// It runs once at build time, so visitors never wait for it.

export const shareImageSize = { width: 1200, height: 630 };

// Reads the fonts and the map picture from disk. "use cache" makes this happen
// once when the site is built, so the preview pictures can be made ahead of
// time instead of on every request.
async function loadShareFiles() {
  "use cache";
  cacheLife("max");
  // Each path is written out in full so the build knows exactly which files to include
  const [extraBold, medium, map] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Geist-ExtraBold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Geist-Medium.ttf")),
    readFile(join(process.cwd(), "public/images/karnataka-districts.svg")),
  ]);
  return {
    extraBold: extraBold.toString("base64"),
    medium: medium.toString("base64"),
    map: map.toString("base64"),
  };
}

const TEXT_WIDTH = 660; // room for the heading, left of the map
const CREAM = "#faf7f2";
const INK = "#1c1917";
const RED = "#c8102e";
const GOLD = "#ffcd00";

type ShareImage = {
  eyebrow?: string; // small red line above the heading
  title: string; // the big heading
  titleHighlight?: string; // part of the heading shown in red
  subtitle: string; // the line under the heading
  footer: string; // small text at the bottom
};

export async function renderShareImage({ eyebrow, title, titleHighlight, subtitle, footer }: ShareImage) {
  const files = await loadShareFiles();
  const extraBold = Buffer.from(files.extraBold, "base64");
  const medium = Buffer.from(files.medium, "base64");
  const mapSrc = `data:image/svg+xml;base64,${files.map}`;
  // Long names get a smaller font so they fit beside the map. The longest single
  // word matters most, because a word can't be split across lines.
  // (Geist ExtraBold letters are about 0.6 of the font size wide.)
  const longestWord = Math.max(...title.split(/[\s-]+/).map((word) => word.length + 1));
  const titleSize = Math.min(92, Math.floor(TEXT_WIDTH / (longestWord * 0.6)));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: CREAM, color: INK, fontFamily: "Geist" }}>
        <div style={{ display: "flex", flex: 1 }}>
          {/* Words on the left */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 760, padding: "0 0 0 72px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 800 }}>
              <div style={{ display: "flex", flexDirection: "column", width: 40, height: 40, borderRadius: 9, overflow: "hidden" }}>
                <div style={{ flex: 1, background: GOLD }} />
                <div style={{ flex: 1, background: RED }} />
              </div>
              State Karnataka
            </div>
            <div style={{ width: 88, height: 8, borderRadius: 4, background: GOLD, marginTop: 56 }} />
            {eyebrow && (
              <div style={{ fontSize: 30, fontWeight: 500, color: RED, marginTop: 24 }}>{eyebrow}</div>
            )}
            <div style={{ display: "flex", flexWrap: "wrap", fontSize: titleSize, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, marginTop: eyebrow ? 8 : 24 }}>
              {titleHighlight ? (
                <>
                  <span>{title.replace(titleHighlight, "").trim()}&nbsp;</span>
                  <span style={{ color: RED }}>{titleHighlight}</span>
                </>
              ) : (
                <span>{title}</span>
              )}
            </div>
            <div style={{ fontSize: 34, fontWeight: 500, lineHeight: 1.3, color: "#57534e", marginTop: 28, maxWidth: 640 }}>
              {subtitle}
            </div>
            <div style={{ fontSize: 24, fontWeight: 500, color: "#78716c", marginTop: 40 }}>{footer}</div>
          </div>
          {/* Karnataka on the right */}
          <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", padding: "36px 40px 28px 0" }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into a picture, not shown on a page */}
            <img src={mapSrc} height={520} width={332} />
          </div>
        </div>
        {/* Gold and red stripe along the bottom, like the site's footer */}
        <div style={{ display: "flex", height: 14 }}>
          <div style={{ flex: 1, background: GOLD }} />
          <div style={{ flex: 1, background: RED }} />
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: "Geist", data: extraBold, weight: 800, style: "normal" },
        { name: "Geist", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
