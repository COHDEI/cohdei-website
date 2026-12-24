import { readdirSync, statSync } from "node:fs";
import { join, parse } from "node:path";
import sharp from "sharp";

async function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      await walk(full);
      continue;
    }
    if (!/\.(jpe?g|png)$/i.test(entry)) continue;
    const { dir: folder, name } = parse(full);
    await sharp(full)
      .webp({ quality: 78 })
      .toFile(join(folder, `${name}.webp`));
    await sharp(full)
      .avif({ quality: 52 })
      .toFile(join(folder, `${name}.avif`));
  }
}

await walk("public/images");
console.log("Generated WebP and AVIF derivatives.");
