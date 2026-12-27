import { readFileSync, readdirSync, statSync } from "node:fs";
import sharp from "sharp";
import { brand } from "../src/config/brand.ts";
import { photoPath, photoWidths } from "../src/config/photos.ts";

const required = [
  brand.header,
  brand.dark,
  brand.emblem,
  brand.whiteEmblem,
  brand.profile,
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

for (const [positive, reversed, viewBox] of [
  [brand.header, brand.dark, "0 0 1016 246"],
  [brand.emblem, brand.whiteEmblem, "0 0 300 300"],
]) {
  const blue = readFileSync("public" + positive, "utf8");
  const white = readFileSync("public" + reversed, "utf8");
  if (!blue.includes(`viewBox="${viewBox}"`) || !blue.includes(`fill="${brand.blue}"`)) {
    throw new Error("Unexpected Website Blue artwork: " + positive);
  }
  if (blue.replace(brand.blue, "#FFFFFF") !== white) {
    throw new Error("Lockup and reversal must use identical geometry: " + reversed);
  }
  if (positive === brand.header && !blue.includes("One Health. Stronger Communities.")) {
    throw new Error("The approved slogan must be part of the supplied lockup.");
  }
}
if (!readFileSync("public/favicon.ico").equals(readFileSync("public" + brand.ico))) {
  throw new Error("Root favicon must match Website Blue");
}
for (const [file, width, height] of [
  [brand.social.url, 1200, 630],
  [brand.apple, 180, 180],
  [brand.png, 128, 128],
]) {
  const info = await sharp("public" + file).metadata();
  if (info.width !== width || info.height !== height) throw new Error("Incorrect size: " + file);
  if (file === brand.apple && info.hasAlpha) throw new Error("Apple icon must be opaque");
}
for (const name of readdirSync("public/images", { recursive: true })) {
  if (!/\.(jpe?g|png)$/i.test(name)) continue;
  for (const width of photoWidths) {
    const file = "public" + photoPath("/images/" + name.replaceAll("\\", "/"), width);
    if (!statSync(file).size) throw new Error("Empty image: " + file);
  }
}
console.log("Website Blue artwork, icons, Earth and responsive images verified.");
