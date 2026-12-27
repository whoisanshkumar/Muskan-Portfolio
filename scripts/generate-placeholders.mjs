// Generates clearly-labelled PLACEHOLDER SVG artwork so the UI can be built
// and reviewed before real files are supplied. These are NOT final designs —
// replace them with Muskan's real artwork (see docs/HANDOFF.md).
// Run: node scripts/generate-placeholders.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

const P = {
  wine: "#4A1025",
  burgundy: "#64152F",
  oxblood: "#32101E",
  charcoal: "#171719",
  dark: "#252528",
  mid: "#77777D",
  light: "#D5D3D4",
  off: "#F2EFF0",
};

function svg({ w, h, title, subtitle, variant = 0, bg = P.charcoal }) {
  const shapes = [
    // variant 0: circle + bar
    `<circle cx="${w * 0.7}" cy="${h * 0.32}" r="${Math.min(w, h) * 0.22}" fill="${P.burgundy}" opacity="0.85"/>
     <rect x="${w * 0.08}" y="${h * 0.62}" width="${w * 0.5}" height="${h * 0.06}" fill="${P.wine}"/>`,
    // variant 1: diagonal blocks
    `<rect x="${w * 0.55}" y="0" width="${w * 0.45}" height="${h}" fill="${P.oxblood}"/>
     <rect x="${w * 0.1}" y="${h * 0.2}" width="${w * 0.35}" height="${h * 0.35}" fill="${P.burgundy}" opacity="0.7" transform="rotate(-8 ${w * 0.27} ${h * 0.37})"/>`,
    // variant 2: arcs
    `<path d="M0 ${h} A ${w * 0.6} ${h * 0.6} 0 0 1 ${w} ${h * 0.4} L ${w} ${h} Z" fill="${P.wine}" opacity="0.8"/>
     <circle cx="${w * 0.3}" cy="${h * 0.3}" r="${Math.min(w, h) * 0.12}" fill="${P.light}" opacity="0.25"/>`,
    // variant 3: grid + square
    `<rect x="${w * 0.6}" y="${h * 0.55}" width="${w * 0.28}" height="${w * 0.28}" fill="${P.burgundy}"/>
     <line x1="0" y1="${h * 0.5}" x2="${w}" y2="${h * 0.5}" stroke="${P.mid}" stroke-width="2" opacity="0.4"/>`,
  ];
  const grid = `<defs><pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0H0V60" fill="none" stroke="${P.light}" stroke-width="1" opacity="0.06"/></pattern></defs><rect width="100%" height="100%" fill="url(#g)"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">
  <rect width="100%" height="100%" fill="${bg}"/>
  ${grid}
  ${shapes[variant % shapes.length]}
  <text x="${w * 0.08}" y="${h * 0.12}" font-family="Georgia, serif" font-size="${Math.round(w * 0.045)}" fill="${P.off}" font-weight="bold" letter-spacing="2">${title}</text>
  <text x="${w * 0.08}" y="${h * 0.12 + Math.round(w * 0.05)}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(w * 0.018)}" fill="${P.mid}" letter-spacing="3">${subtitle}</text>
  <text x="${w * 0.08}" y="${h * 0.94}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(w * 0.016)}" fill="${P.mid}" letter-spacing="2">PLACEHOLDER — REPLACE WITH REAL ARTWORK</text>
</svg>`;
}

const files = [
  // Posters (varied aspect ratios)
  ["works/posters/01.svg", { w: 1200, h: 1600, title: "POSTER 01", subtitle: "PORTRAIT", variant: 0, bg: P.oxblood }],
  ["works/posters/02.svg", { w: 1600, h: 1200, title: "POSTER 02", subtitle: "LANDSCAPE", variant: 1, bg: P.charcoal }],
  ["works/posters/03.svg", { w: 1200, h: 1500, title: "POSTER 03", subtitle: "PORTRAIT", variant: 2, bg: P.wine }],
  ["works/posters/04.svg", { w: 1400, h: 1400, title: "POSTER 04", subtitle: "SQUARE", variant: 3, bg: P.dark }],
  ["works/posters/05.svg", { w: 1200, h: 1700, title: "POSTER 05", subtitle: "TALL", variant: 1, bg: P.oxblood }],
  ["works/posters/06.svg", { w: 1600, h: 1000, title: "POSTER 06", subtitle: "PANORAMIC", variant: 2, bg: P.charcoal }],
  // Motion poster frame
  ["works/motion/01-poster.svg", { w: 1600, h: 900, title: "MOTION 01", subtitle: "POSTER FRAME", variant: 3, bg: P.wine }],
  // Website screenshots
  ["works/websites/01.svg", { w: 1600, h: 1000, title: "FASHION SITE", subtitle: "HOMEPAGE", variant: 1, bg: P.dark }],
  ["works/websites/02.svg", { w: 1600, h: 1000, title: "STUDIO SITE", subtitle: "HOMEPAGE", variant: 0, bg: P.oxblood }],
  // T-shirt front/back mockups
  ["works/tshirts/01-front.svg", { w: 1000, h: 1250, title: "TEE I", subtitle: "FRONT", variant: 2, bg: P.dark }],
  ["works/tshirts/01-back.svg", { w: 1000, h: 1250, title: "TEE I", subtitle: "BACK", variant: 0, bg: P.dark }],
  ["works/tshirts/02-front.svg", { w: 1000, h: 1250, title: "TEE II", subtitle: "FRONT", variant: 3, bg: P.charcoal }],
  ["works/tshirts/02-back.svg", { w: 1000, h: 1250, title: "TEE II", subtitle: "BACK", variant: 1, bg: P.charcoal }],
  // OG image
  ["og-image.svg", { w: 1200, h: 630, title: "MUSKAN YADAV", subtitle: "PART CODE, PART CANVAS", variant: 1, bg: P.oxblood }],
];

for (const [rel, opts] of files) {
  const path = join(root, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, svg(opts), "utf8");
  console.log("wrote", rel);
}
console.log("Done.", files.length, "placeholder assets generated.");
