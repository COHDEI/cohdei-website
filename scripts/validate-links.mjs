import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = "out";
if (!existsSync(outDir)) {
  console.error("Static export directory out/ is missing.");
  process.exit(1);
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (entry.endsWith(".html")) htmlFiles.push(full);
  }
}
walk(outDir);

const missing = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((match) => match[1]);
  for (const href of hrefs) {
    if (
      href.startsWith("/_next") ||
      href.startsWith("/brand") ||
      href.startsWith("/images") ||
      href.startsWith("/earth") ||
      href.startsWith("/illustrations")
    ) {
      const asset = join("out", href);
      if (!existsSync(asset) && !existsSync(join("public", href)))
        missing.push(`${file} -> ${href}`);
      continue;
    }
    const clean = href.endsWith("/") ? href : `${href}/`;
    const candidates = [
      join(outDir, clean, "index.html"),
      join(outDir, href.replace(/^\//, "")),
      join(outDir, `${href.replace(/^\//, "")}.html`),
    ];
    if (href === "/") continue;
    if (!candidates.some((candidate) => existsSync(candidate))) {
      missing.push(`${file} -> ${href}`);
    }
  }
}

if (missing.length) {
  console.error("Broken internal links:\n" + missing.join("\n"));
  process.exit(1);
}

console.log(`Validated links in ${htmlFiles.length} HTML files.`);
