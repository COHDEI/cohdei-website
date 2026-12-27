import { readFileSync, readdirSync, statSync } from "node:fs";
import sharp from "sharp";
import { brand } from "../src/config/brand.ts";
import { photoPath, photoWidths } from "../src/config/photos.ts";

const required = [
  brand.header,
  brand.dark,
  brand.emblem,
  brand.primary,
  brand.ink,
  brand.favicon,
  brand.png,
  brand.ico,
  brand.apple,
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

for (const file of [brand.header, brand.dark, brand.primary, brand.emblem]) {
  const svg = readFileSync("public" + file, "utf8");
  for (const group of ["community", "animal", "land", "water"]) {
    if (!svg.includes('id="' + group + '"')) throw new Error(file + " missing " + group);
  }
}
if (!readFileSync("public/favicon.ico").equals(readFileSync("public" + brand.ico))) {
  throw new Error("Root favicon must match Care Final");
}
for (const [file, width, height] of [
  [brand.social.url, 1200, 630],
  [brand.apple, 180, 180],
]) {
  const info = await sharp("public" + file).metadata();
  if (info.width !== width || info.height !== height) throw new Error("Incorrect size: " + file);
}
for (const name of readdirSync("public/images", { recursive: true })) {
  if (!/\.(jpe?g|png)$/i.test(name)) continue;
  for (const width of photoWidths) {
    const file = "public" + photoPath("/images/" + name.replaceAll("\\", "/"), width);
    if (!statSync(file).size) throw new Error("Empty image: " + file);
  }
}
console.log("Care artwork, icons, Earth and responsive images verified.");
