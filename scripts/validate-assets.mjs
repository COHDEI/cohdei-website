import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const required = [
  "public/brand/cohdei-logo.svg",
  "public/brand/cohdei-logo-white.svg",
  "public/brand/cohdei-symbol.svg",
  "public/brand/cohdei-symbol-white.svg",
  "public/brand/cohdei-wordmark.svg",
  "public/brand/cohdei-wordmark-white.svg",
  "public/brand/cohdei-lockup-compact.svg",
  "public/brand/cohdei-monochrome.svg",
  "public/brand/favicon.svg",
  "public/brand/cohdei-logo-transparent.png",
  "public/brand/apple-touch-icon.png",
  "public/brand/favicon-32.png",
  "public/brand/cohdei-social.png",
  "public/brand/cohdei-social-profile.png",
  "public/brand/concepts/comparison-sheet.svg",
  "public/earth/earth-color-2k.jpg",
  "public/earth/earth-color-4k.jpg",
  "public/earth/earth-bump.jpg",
  "public/earth/earth-clouds.png",
  "public/earth/earth-fallback.jpg",
  "public/images/hero/hero-farmer-cattle.jpg",
  "public/images/health/kaduna-clinician.jpg",
  "public/images/health/healthcare-rural-visit.jpg",
  "public/images/animals/farmer-cattle-adamawa.jpg",
  "public/images/environment/river-fields-abuja.jpg",
  "public/images/community/aerial-village-kaduna.jpg",
];

const missing = required.filter((file) => !existsSync(file));
if (missing.length) {
  console.error("Missing assets:\n" + missing.join("\n"));
  process.exit(1);
}

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (statSync(full).size < 1000) {
      console.error(`Asset too small: ${full}`);
      process.exit(1);
    }
  }
}

walk("public/images");
walk("public/earth");
console.log("Asset validation passed.");
