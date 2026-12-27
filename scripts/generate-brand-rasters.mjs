import { copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";
import { brand } from "../src/config/brand.ts";

await copyFile("public" + brand.ico, "public/favicon.ico");

const { width, height, url } = brand.social;
const photo = await sharp("public/images/hero/hero-farmer-cattle.jpg")
  .resize(685, height, { position: "centre" })
  .png()
  .toBuffer();
const logo = await sharp("public" + brand.dark)
  .resize(284)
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
const navy = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <path d="M0 0 H660 Q484 314 615 630 H0 Z" fill="#072954"/>
  <path d="M64 546 Q240 509 440 541" fill="none" stroke="#9adfff" stroke-width="5" stroke-linecap="round"/>
</svg>`);

await sharp({ create: { width, height, channels: 3, background: "#072954" } })
  .composite([
    { input: photo, top: 0, left: width - 685 },
    { input: navy, top: 0, left: 0 },
    { input: logo, top: 75, left: 62 },
    { input: headline, top: 274, left: 62 },
  ])
  .png()
  .toFile("public" + url);
