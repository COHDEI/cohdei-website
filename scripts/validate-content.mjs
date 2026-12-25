import { existsSync, readFileSync } from "node:fs";

const files = [
  "src/content/site.ts",
  "src/content/navigation.ts",
  "src/content/homepage.ts",
  "src/content/about.ts",
  "src/content/one-health.ts",
  "src/content/focus-areas.ts",
  "src/content/projects.ts",
  "src/content/stories.ts",
  "src/content/media.ts",
  "src/content/impact.ts",
  "src/content/legal.ts",
];

for (const file of files) {
  if (!existsSync(file)) {
    console.error(`Missing content file: ${file}`);
    process.exit(1);
  }
}

const focus = readFileSync("src/content/focus-areas.ts", "utf8");
const slugs = [...focus.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);
if (new Set(slugs).size !== slugs.length) {
  console.error("Duplicate focus area slugs.");
  process.exit(1);
}

const homepageSource = readFileSync("src/content/homepage.ts", "utf8");
const imageRefs = [...homepageSource.matchAll(/(?:src|mobileSrc): "(\/images\/[^"]+)"/g)].map(
  (match) => match[1],
);
for (const src of imageRefs) {
  if (!existsSync(`public${src}`)) {
    console.error(`Missing homepage image: ${src}`);
    process.exit(1);
  }
}

const forbidden = ["10,000 beneficiaries", "award-winning", "registered charity number"];
const corpus = files
  .map((file) => readFileSync(file, "utf8"))
  .join("\n")
  .toLowerCase();
for (const phrase of forbidden) {
  if (corpus.includes(phrase)) {
    console.error(`Forbidden fabricated claim: ${phrase}`);
    process.exit(1);
  }
}

console.log("Content validation passed.");
