import { readFileSync } from "node:fs";
import sharp from "sharp";

const symbol = readFileSync("public/brand/cohdei-symbol.svg");
const logo = readFileSync("public/brand/cohdei-logo.svg");
const favicon = readFileSync("public/brand/favicon.svg");

await sharp(logo).resize(1200, 206).png().toFile("public/brand/cohdei-logo-transparent.png");
await sharp(favicon).resize(180, 180).png().toFile("public/brand/apple-touch-icon.png");
await sharp(favicon).resize(32, 32).png().toFile("public/brand/favicon-32.png");
await sharp(favicon).resize(32, 32).toFile("public/brand/favicon.ico");
await sharp({
  create: { width: 1200, height: 630, channels: 4, background: "#04152D" },
})
  .composite([{ input: await sharp(symbol).resize(220, 220).png().toBuffer(), top: 205, left: 80 }])
  .png()
  .toFile("public/brand/cohdei-social.png");

console.log("Brand raster assets generated.");
