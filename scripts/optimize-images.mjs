import { mkdir, readdir } from "node:fs/promises";
import { dirname } from "node:path";
import sharp from "sharp";
import { photoPath, photoWidths } from "../src/config/photos.ts";

const sources = await readdir("public/images", { recursive: true });
for (const name of sources.filter((entry) => /\.(jpe?g|png)$/i.test(entry))) {
  const source = "/images/" + name.replaceAll("\\", "/");
  const input = sharp("public" + source).rotate();
  const { width: originalWidth, height: originalHeight } = await input.metadata();
  console.log(`${source} ${originalWidth}x${originalHeight}`);
  await mkdir(dirname("public" + photoPath(source, 480)), { recursive: true });
  for (const width of photoWidths) {
    await input
      .clone()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: width <= 768 ? 76 : 81, effort: 4 })
      .toFile("public" + photoPath(source, width));
  }
}
