import { readFileSync } from "node:fs";
import sharp from "sharp";

const symbol = readFileSync("public/brand/cohdei-symbol.svg");
const logo = readFileSync("public/brand/cohdei-logo.svg");
const wordmark = readFileSync("public/brand/cohdei-wordmark-white.svg");
const favicon = readFileSync("public/brand/favicon.svg");

await sharp(logo).resize({ width: 1200 }).png().toFile("public/brand/cohdei-logo-transparent.png");
await sharp(favicon).resize(180, 180).png().toFile("public/brand/apple-touch-icon.png");
await sharp(favicon).resize(32, 32).png().toFile("public/brand/favicon-32.png");
await sharp(favicon).resize(32, 32).toFile("public/brand/favicon.ico");

const socialSymbol = await sharp(symbol).resize(280, 280).png().toBuffer();
const socialWordmark = await sharp(wordmark).resize({ width: 520 }).png().toBuffer();

await sharp({
  create: { width: 1080, height: 1080, channels: 4, background: "#04152D" },
})
  .composite([{ input: socialSymbol, top: 400, left: 400 }])
  .png()
  .toFile("public/brand/cohdei-social-profile.png");

await sharp({
  create: { width: 1200, height: 630, channels: 4, background: "#04152D" },
})
  .composite([
    { input: await sharp(symbol).resize(168, 168).png().toBuffer(), top: 231, left: 96 },
    { input: socialWordmark, top: 286, left: 292 },
  ])
  .png()
  .toFile("public/brand/cohdei-social.png");

console.log("Brand raster assets generated.");
