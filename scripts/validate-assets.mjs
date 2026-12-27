import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import sharp from "sharp";
import { brand, logoDimensions } from "../src/config/brand.ts";
import { photoPath, photoWidths } from "../src/config/photos.ts";

// Source checksums protect the outlined lettering, cutouts and cross even if both
// members of a pair are edited together. Update only with an approved replacement.
const approved = {
  primary: "3077a9b714b7f10e45be3c92229c41cc93e62ab3b82d71c906b0e08e0f50f6f8",
  primaryReverse: "9de0ef802114e7135ffb8e7b17d57cc59951f1a042bb6d234e6da3988df60949",
  header: "9d28d46a0e81a6ad4bd8fe8c757b3b24b7ba696e86df10e51493fb574b7817f5",
  headerReverse: "31f587ae41598666eca8909915efa6e4fa685b1753caed1705161558aa73a7ba",
  compact: "5412e9041b217b7643908353743d41d4a34cec85dbf84377f60a1f2421508a89",
  compactReverse: "9efff5a26167b64e0d312854691594121a92dadc4da0292d3c892f402f8d4d7b",
  emblem: "4f4e742e4db91970557771950de3f9a24df851a1397a09f4e86e04ff6580b904",
  emblemReverse: "f03f134b499a807ff5ec9ee6567ad108814595a317d38426d3fc42ff31b66780",
  favicon: "4395af4ff18a0a0314252c114138dc4526e64fc82c56d0063520f7715a94b791",
  png: "c2b5b4140c0594be44769fa9bf343f353c1e8730d8513aed5f46984ec74e7741",
  ico: "8fc67dd264f17dd5831f9b5b9428147591a2382480e4f8f417dca0acbdabdd43",
  apple: "a249e5a724fc082ffe8734a189e4ec4d9105c29fd813db5249e28221a54ae061",
};

for (const [key, digest] of Object.entries(approved)) {
  const file = brand[key];
  const folder = key === "png" ? "PNG" : "Web";
  if (!file.startsWith(`/brand/COHDEI-Brand/${folder}/`)) {
    throw new Error("Unexpected brand path: " + file);
  }
  const bytes = readFileSync("public" + file);
  if (createHash("sha256").update(bytes).digest("hex") !== digest) {
    throw new Error("File differs from the approved artwork: " + file);
  }
}

const tokens = readFileSync("src/styles/tokens.css", "utf8");
for (const [token, value] of Object.entries({
  primary: brand.purple,
  kraft: brand.kraft,
  white: brand.white,
})) {
  if (!new RegExp(`--color-${token}:\\s*${value};`, "i").test(tokens)) {
    throw new Error("Brand colour mismatch for --color-" + token);
  }
}

const required = [
  brand.social.url,
  "/favicon.ico",
  "/earth/earth-color-2k.jpg",
  "/earth/earth-color-4k.jpg",
  "/earth/earth-bump.jpg",
  "/earth/earth-clouds.png",
  "/earth/earth-fallback.jpg",
  "/earth/earth-small.jpg",
];

for (const file of required) {
  if (statSync("public" + file).size < 1000) throw new Error("Invalid asset: " + file);
}

function artwork(key, foreground) {
  const file = brand[key];
  const svg = readFileSync("public" + file, "utf8");
  const [width, height] = logoDimensions[key] ?? logoDimensions.emblem;
  const dimensions = `width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"`;
  if (!svg.includes(dimensions)) throw new Error("Incorrect SVG dimensions: " + file);
  const fills = [...svg.matchAll(/ fill="([^"]+)"/g)].map((match) => match[1]);
  if (!fills.includes(foreground) || fills.some((c) => c !== foreground && c !== brand.kraft)) {
    throw new Error("Unexpected artwork colours: " + file);
  }
  const cross = `<g transform="translate(8.25 8.25) scale(0.945)"><path fill="${brand.kraft}"`;
  if (fills.filter((colour) => colour === brand.kraft).length !== 1 || !svg.includes(cross)) {
    throw new Error("Missing approved central kraft cross: " + file);
  }
  if (/^(primary|header)/.test(key) && !svg.includes(brand.slogan)) {
    throw new Error("Missing approved slogan: " + file);
  }
  return svg.match(/ (?:transform|d|fill-rule)="[^"]+"/g).join("\n");
}

for (const key of ["primary", "header", "compact", "emblem"]) {
  if (artwork(key, brand.purple) !== artwork(key + "Reverse", brand.white)) {
    throw new Error("The reversed artwork must preserve the original geometry: " + key);
  }
}
artwork("favicon", brand.purple);
if (!readFileSync("public/favicon.ico").equals(readFileSync("public" + brand.ico))) {
  throw new Error("Root favicon must match the supplied ICO");
}
for (const [file, width, height] of [
  [brand.social.url, 1200, 630],
  [brand.apple, 180, 180],
  [brand.png, 128, 128],
]) {
  const info = await sharp("public" + file).metadata();
  if (info.width !== width || info.height !== height) throw new Error("Incorrect size: " + file);
  if (file === brand.apple && !(await sharp("public" + file).stats()).isOpaque) {
    throw new Error("Apple icon must be opaque");
  }
}
for (const name of readdirSync("public/images", { recursive: true })) {
  if (!/\.(jpe?g|png)$/i.test(name)) continue;
  for (const width of photoWidths) {
    const file = "public" + photoPath("/images/" + name.replaceAll("\\", "/"), width);
    if (!statSync(file).size) throw new Error("Empty image: " + file);
  }
}
console.log("COHDEI artwork, icons, Earth and responsive images verified.");
