// Security headers: short instructions sent with every page and file, telling
// the visitor's browser what to refuse. next.config.ts adds them to the whole site.

const isDev = process.env.NODE_ENV === "development";

// The only other website our pages load anything from: the Explore map's
// background (style, tiles, map lettering and icons)
const MAP = "https://tiles.openfreemap.org";

// Content-Security-Policy: the list of places each kind of thing may come from.
// It starts from "nothing" and allows only what the site really uses.
const contentSecurityPolicy = {
  "default-src": ["'none'"], // anything not listed below is refused
  // Scripts: only our own files, plus the small scripts written inside our own
  // pages. Next.js writes those into every page (about 80 each, different on
  // every page). Listing them one by one isn't possible for pages built ahead of
  // time: the alternative, a one-time code (a "nonce"), would mean building every
  // page again for every visit. No page ever puts a visitor's text into its HTML,
  // and once a page has loaded, components/ScriptLock.tsx switches these off too.
  // Never allowed: scripts from other sites, and turning text into code ("eval").
  "script-src": ["'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : [])],
  // ...and never scripts hidden in an element, like <img onerror="...">, which is
  // the usual way an attack gets in
  "script-src-attr": ["'none'"],
  // The map's helper script (web worker) is our own file in public/maplibre
  "worker-src": ["'self'"],
  // Styles: only our own files...
  "style-src": ["'self'", ...(isDev ? ["'unsafe-inline'"] : [])],
  // ...plus style="..." on an element, used for bar lengths and party colours
  "style-src-attr": ["'unsafe-inline'"],
  "font-src": ["'self'"],
  "img-src": ["'self'", "data:"], // data: the small icons inside the map's stylesheet
  "connect-src": ["'self'", MAP, ...(isDev ? ["ws:"] : [])],
  "manifest-src": ["'self'"],
  "form-action": ["'none'"], // there are no forms to send
  "base-uri": ["'none'"], // nobody can change where our links point
  "object-src": ["'none'"], // no old-style plugins
  "frame-ancestors": ["'none'"], // no site may show ours inside a frame
};

// Browser features the site never uses, switched off for us and anything we load
const unusedFeatures = [
  "accelerometer",
  "autoplay",
  "bluetooth",
  "camera",
  "clipboard-read",
  "display-capture",
  "encrypted-media",
  "fullscreen",
  "geolocation",
  "gyroscope",
  "hid",
  "idle-detection",
  "magnetometer",
  "microphone",
  "midi",
  "payment",
  "picture-in-picture",
  "publickey-credentials-get",
  "screen-wake-lock",
  "serial",
  "usb",
  "xr-spatial-tracking",
];

export const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: Object.entries(contentSecurityPolicy)
      .map(([rule, places]) => `${rule} ${places.join(" ")}`)
      .join("; "),
  },
  // Always use the encrypted address (https), for the next two years
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  // Trust the file type we state; never guess that a file might be a script
  { key: "X-Content-Type-Options", value: "nosniff" },
  // The same as frame-ancestors above, for older browsers
  { key: "X-Frame-Options", value: "DENY" },
  // Other sites learn only that a visitor came from this site, not which page
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    // Copying is kept for our own pages: the game's Share button uses it
    value: [...unusedFeatures.map((feature) => `${feature}=()`), "clipboard-write=(self)"].join(", "),
  },
  // Windows opened from other sites can't reach into ours
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Other sites can't build our pictures, scripts or files into their own pages
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
];

// The exception: link-preview pictures exist to be shown by other sites and apps
export const sharePictureHeaders = [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }];
