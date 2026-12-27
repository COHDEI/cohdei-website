import { appendFileSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const directory = ".lighthouseci";
const reports = readdirSync(directory)
  .filter((file) => file.startsWith("lhr-") && file.endsWith(".json"))
  .map((file) => JSON.parse(readFileSync(`${directory}/${file}`, "utf8")));

if (!reports.length) throw new Error("No Lighthouse reports were generated");

const pages = Map.groupBy(reports, (report) => new URL(report.requestedUrl).pathname);
const lines = [
  "## Lighthouse mobile lab medians",
  "",
  "| Page | Runs | Performance | Accessibility | Best practices | SEO | LCP (ms) | CLS | TBT (ms) |",
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
];

for (const [path, samples] of pages) {
  const median = (read) => {
    const values = samples.map(read).sort((a, b) => a - b);
    if (!values.every(Number.isFinite)) throw new Error(`Missing metric on ${path}`);
    return values[Math.floor(values.length / 2)];
  };
  const scores = ["performance", "accessibility", "best-practices", "seo"].map((id) =>
    Math.round(median((report) => report.categories[id].score) * 100),
  );
  const audit = (id) => median((report) => report.audits[id].numericValue);
  const lcp = audit("largest-contentful-paint").toFixed(0);
  const cls = audit("cumulative-layout-shift").toFixed(3);
  const tbt = audit("total-blocking-time").toFixed(0);
  lines.push(
    `| ${path} | ${samples.length} | ${scores.join(" | ")} | ${lcp} | ${cls} | ${tbt} |`,
  );
}
lines.push("", "These are lab measurements. Field INP requires real visitor data.", "");
const summary = lines.join("\n");
console.log(summary);
writeFileSync("screenshots/lighthouse/medians.md", summary);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
