import { mkdir, readdir } from "node:fs/promises";
import { basename } from "node:path";
import sharp from "sharp";
import { brand } from "../src/config/brand.ts";

const batch = process.argv[2];
const output = `screenshots/sheets/${batch}`;
await mkdir(output, { recursive: true });
const groups = new Map();
for (const file of await readdir(`screenshots/${batch}`, { recursive: true })) {
  if (!file.endsWith(".jpg")) continue;
  const group = file.split("/")[0];
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push(`screenshots/${batch}/${file}`);
}
if (!groups.size) throw new Error(`No screenshots in ${batch}`);

async function compose(name, files) {
  const full = name.includes("full");
  const columns = Math.min(files.length, full ? 7 : name.includes("mobile") ? 5 : 4);
  const tile = full ? 216 : name.includes("mobile") ? 275 : 400;
  const maxHeight = full ? 1580 : 610;
  const rows = Array(columns).fill(0);
  const layers = [];

  // Thumbnails contain the entire screenshot. Pack taller pages first to limit empty space.
  const thumbnails = [];
  for (const file of files.sort()) {
    const { data, info } = await sharp(file)
      .resize({ width: tile - 8, height: maxHeight, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 90 })
      .toBuffer({ resolveWithObject: true });
    thumbnails.push({ data, info, title: basename(file, ".jpg") });
  }
  if (full) thumbnails.sort((a, b) => b.info.height - a.info.height);
  for (const { data, info, title } of thumbnails) {
    const top = Math.min(...rows);
    const column = rows.indexOf(top);
    const left = column * tile;
    const label = Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${tile}" height="25"><text x="5" y="17" fill="white" font-family="sans-serif" font-size="13">${title}</text></svg>`,
    );
    layers.push({ input: label, top, left });
    layers.push({ input: data, top: top + 25, left: left + 4 });
    rows[column] += info.height + 33;
  }
  await sharp({
    create: {
      width: tile * columns,
      height: Math.max(...rows),
      channels: 3,
      background: brand.purple,
    },
  })
    .composite(layers)
    .jpeg({ quality: 92 })
    .toFile(`${output}/${name}.jpg`);
}

for (const [name, files] of groups) await compose(name, files);
if (batch === "preview") {
  await sharp("out" + brand.social.url)
    .jpeg({ quality: 95 })
    .toFile(`${output}/social.jpg`);

  // Review the exported originals at their intended widths, independent of page crops.
  const sheet = { width: 680, height: 560, channels: 3 };
  const reverse = await sharp({ create: { ...sheet, background: brand.purple } })
    .png()
    .toBuffer();
  const samples = [{ input: reverse, left: sheet.width, top: 0 }];
  for (const [key, width, top] of [
    ["primary", 560, 50],
    ["header", 345, 240],
    ["compact", 220, 369],
    ["emblem", 75, 455],
  ]) {
    for (const suffix of ["", "Reverse"]) {
      const input = await sharp("out" + brand[key + suffix])
        .resize(width)
        .png()
        .toBuffer();
      samples.push({ input, top, left: 54 + (suffix ? sheet.width : 0) });
    }
  }
  await sharp({
    create: { ...sheet, width: sheet.width * 2, background: brand.white },
  })
    .composite(samples)
    .png()
    .toFile(`${output}/brand.png`);
}
