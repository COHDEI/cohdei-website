import { copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";
import { brand } from "../src/config/brand.ts";

await copyFile("public" + brand.ico, "public/favicon.ico");
await sharp("public" + brand.profile)
  .resize(180, 180)
  .flatten({ background: brand.blue })
  .png()
  .toFile("public" + brand.apple);

const { width, height, url } = brand.social;
const photoWidth = 620;
const photo = await sharp("public/images/hero/hero-farmer-cattle.jpg")
  .resize(photoWidth, height, { position: "centre" })
  .png()
  .toBuffer();
const logo = await sharp("public" + brand.dark)
  .resize(352)
  .png()
  .toBuffer();
const headline = await sharp({
  text: {
    text: '<span foreground="#ffffff">Health begins\nwith connection.</span>',
    fontfile: resolve("scripts/fonts/Montserrat.ttf"),
    font: "Montserrat Bold 48",
    rgba: true,
    spacing: 6,
  },
})
  .png()
  .toBuffer();

await sharp({ create: { width, height, channels: 3, background: brand.blue } })
  .composite([
    { input: photo, top: 0, left: width - photoWidth },
    { input: logo, top: 68, left: 62 },
    { input: headline, top: 430, left: 62 },
  ])
  .png()
  .toFile("public" + url);
