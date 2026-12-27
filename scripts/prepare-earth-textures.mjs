import { createWriteStream, existsSync, mkdirSync } from "node:fs";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";
import sharp from "sharp";

const outDir = "public/earth";
mkdirSync(outDir, { recursive: true });

const sources = {
  color: [
    "https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-topography-bathymetry/december/world.topo.bathy.200412.3x5400x2700.jpg",
    "https://eoimages.gsfc.nasa.gov/images/imagerecords/73000/73909/world.topo.bathy.200412.3x5400x2700.jpg",
  ],
  clouds: [
    "https://eoimages.gsfc.nasa.gov/images/imagerecords/57000/57747/cloud_combined_2048.jpg",
    "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/planets/earth_clouds_1024.png",
    "https://raw.githubusercontent.com/mrdoob/three.js/r170/examples/textures/planets/earth_clouds_1024.png",
  ],
  night: [
    "https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/79000/79765/dnb_land_ocean_ice.2012.3600x1800.jpg",
    "https://eoimages.gsfc.nasa.gov/images/imagerecords/79000/79765/dnb_land_ocean_ice.2012.3600x1800.jpg",
  ],
};

async function download(urls, dest) {
  if (existsSync(dest)) return;
  let lastError = "No URL succeeded";
  for (const url of urls) {
    try {
      const response = await fetch(url, {
        headers: { "User-Agent": "COHDEI-website-build/1.0" },
      });
      if (!response.ok || !response.body) {
        lastError = `${url} -> ${response.status}`;
        console.warn(lastError);
        continue;
      }
      await pipeline(Readable.fromWeb(response.body), createWriteStream(dest));
      return;
    } catch (error) {
      lastError = `${url} -> ${error instanceof Error ? error.message : "download failed"}`;
      console.warn(lastError);
    }
  }
  throw new Error(lastError);
}

async function cloudsToAlpha(src, dest) {
  const source = sharp(src);
  const { hasAlpha } = await source.metadata();
  // The fallback PNG already encodes the cloud density in alpha. The NASA JPEG
  // stores it as luminance. Read exactly one channel in either case.
  const mask = hasAlpha ? source.extractChannel("alpha") : source.greyscale();
  const { data, info } = await mask
    .resize(2048, 1024)
    .blur(0.8)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i += 1) {
    const value = data[i];
    const offset = i * 4;
    rgba[offset] = 255;
    rgba[offset + 1] = 255;
    rgba[offset + 2] = 255;
    rgba[offset + 3] = value;
  }
  await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toFile(dest);
}

async function renderFallback(colorPath, dest) {
  const size = 1000;
  const { data, info } = await sharp(colorPath)
    .resize(2048, 1024)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(size * size * 3);
  const background = [7, 41, 84];
  const centre = size / 2;
  const radius = size * 0.435;
  const yaw = (16 * Math.PI) / 180;
  const tilt = (8 * Math.PI) / 180;

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const nx = (x - centre) / radius;
      const ny = (centre - y) / radius;
      const radiusSquared = nx * nx + ny * ny;
      const index = (y * size + x) * 3;

      if (radiusSquared > 1) {
        const glow = Math.max(0, 1 - (Math.sqrt(radiusSquared) - 1) / 0.045) ** 2;
        out[index] = Math.min(255, background[0] + glow * 36);
        out[index + 1] = Math.min(255, background[1] + glow * 88);
        out[index + 2] = Math.min(255, background[2] + glow * 132);
        continue;
      }

      const nz = Math.sqrt(1 - radiusSquared);
      const tiltedY = ny * Math.cos(tilt) + nz * Math.sin(tilt);
      const tiltedZ = -ny * Math.sin(tilt) + nz * Math.cos(tilt);
      const rotatedX = nx * Math.cos(yaw) + tiltedZ * Math.sin(yaw);
      const rotatedZ = -nx * Math.sin(yaw) + tiltedZ * Math.cos(yaw);
      const latitude = Math.asin(Math.max(-1, Math.min(1, tiltedY)));
      const longitude = Math.atan2(rotatedX, rotatedZ);
      const u = longitude / (2 * Math.PI) + 0.5;
      const v = 0.5 - latitude / Math.PI;
      const tx = Math.min(info.width - 1, Math.max(0, Math.floor(u * info.width)));
      const ty = Math.min(info.height - 1, Math.max(0, Math.floor(v * info.height)));
      const textureIndex = (ty * info.width + tx) * 3;
      const light = Math.sqrt(Math.max(0.055, nx * -0.43 + ny * 0.31 + nz * 0.91));
      out[index] = Math.min(255, data[textureIndex] * light);
      out[index + 1] = Math.min(255, data[textureIndex + 1] * light);
      out[index + 2] = Math.min(255, data[textureIndex + 2] * light);
    }
  }

  await sharp(out, { raw: { width: size, height: size, channels: 3 } })
    .jpeg({ quality: 88 })
    .toFile(dest);
}

await download(sources.color, `${outDir}/source-color.jpg`);
await download(sources.clouds, `${outDir}/source-clouds.jpg`);
try {
  await download(sources.night, `${outDir}/source-night.jpg`);
} catch {
  console.warn("Night texture unavailable; continuing without it.");
}

await sharp(`${outDir}/source-color.jpg`)
  .resize(2048, 1024)
  .jpeg({ quality: 82 })
  .toFile(`${outDir}/earth-color-2k.jpg`);
await sharp(`${outDir}/source-color.jpg`)
  .resize(4096, 2048)
  .jpeg({ quality: 84 })
  .toFile(`${outDir}/earth-color-4k.jpg`);
await sharp(`${outDir}/source-color.jpg`)
  .resize(2048, 1024)
  .greyscale()
  .jpeg({ quality: 78 })
  .toFile(`${outDir}/earth-bump.jpg`);
await cloudsToAlpha(`${outDir}/source-clouds.jpg`, `${outDir}/earth-clouds.png`);

if (existsSync(`${outDir}/source-night.jpg`)) {
  await sharp(`${outDir}/source-night.jpg`)
    .resize(2048, 1024)
    .jpeg({ quality: 80 })
    .toFile(`${outDir}/earth-night.jpg`);
}

await renderFallback(`${outDir}/earth-color-2k.jpg`, `${outDir}/earth-fallback.jpg`);
await sharp(`${outDir}/earth-fallback.jpg`)
  .resize(520)
  .jpeg({ quality: 80 })
  .toFile(`${outDir}/earth-small.jpg`);

console.log("Earth textures prepared.");
