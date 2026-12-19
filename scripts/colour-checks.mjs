// Colour tests used by npm run check:data and npm run data:panel.
//
// - contrast(a, b): WCAG contrast ratio between two colours (4.5 or more is
//   readable for normal-size text).
// - colourGap(a, b, vision): how different two colours look (CIE76 ΔE in the
//   Lab colour space; above about 10 is easy to tell apart), for normal vision or
//   simulated colour blindness, using the matrices from Machado, Oliveira and
//   Fernandes (2009), full severity.
// - mapFill(colour): what a fill looks like on the map, drawn see-through over
//   the light base map.

export const MAP_FILL_OPACITY = 0.7;
const BASE_MAP = "#f2efe9";

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const clamp = (x) => Math.min(1, Math.max(0, x));

const SIMULATION = {
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
export const VISION_TYPES = ["normal", ...Object.keys(SIMULATION)];

function simulate(rgb, vision) {
  if (vision === "normal") return rgb;
  const lin = rgb.map(toLinear);
  return SIMULATION[vision].map((row) => toSrgb(clamp(row[0] * lin[0] + row[1] * lin[1] + row[2] * lin[2])));
}

function toLab(rgb) {
  const [r, g, b] = rgb.map(toLinear);
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047);
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b);
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

const toRgb = (c) => (typeof c === "string" ? hex(c) : c);

export function mapFill(colour) {
  const base = hex(BASE_MAP);
  return toRgb(colour).map((v, i) => v * MAP_FILL_OPACITY + base[i] * (1 - MAP_FILL_OPACITY));
}

export function colourGap(a, b, vision = "normal") {
  const [la, lb] = [toLab(simulate(toRgb(a), vision)), toLab(simulate(toRgb(b), vision))];
  return Math.hypot(la[0] - lb[0], la[1] - lb[1], la[2] - lb[2]);
}

export function contrast(a, b) {
  const lum = (c) => {
    const [r, g, bl] = toRgb(c).map(toLinear);
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export const BASE_MAP_COLOUR = BASE_MAP;
