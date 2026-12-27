import { copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";
import { brand } from "../src/config/brand.ts";

await copyFile("public" + brand.ico, "public/favicon.ico");

const { width, height, url } = brand.social;
const inset = 32;
const photoWidth = 590;
const photoHeight = height - 2 * inset;
const mask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${photoWidth}" height="${photoHeight}">
    <rect width="100%" height="100%" rx="24"/>
  </svg>`,
);
const photo = await sharp("public/images/hero/hero-farmer-cattle.jpg")
  .resize(photoWidth, photoHeight, { position: "centre" })
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toBuffer();
const logo = await sharp("public" + brand.header)
  .resize(360)
  .png()
  .toBuffer();
const headline = await sharp({
  text: {
    text: `<span foreground="${brand.purple}">Health begins\nwith connection.</span>`,
    fontfile: resolve("scripts/fonts/Montserrat.ttf"),
    font: "Montserrat Bold 54",
    rgba: true,
    spacing: 6,
  },
})
  .png()
  .toBuffer();

await sharp({ create: { width, height, channels: 3, background: brand.white } })
  .composite([
    { input: photo, top: inset, left: width - photoWidth - inset },
    { input: logo, top: 76, left: 56 },
    { input: headline, top: 380, left: 56 },
  ])
  .png()
  .toFile("public" + url);
