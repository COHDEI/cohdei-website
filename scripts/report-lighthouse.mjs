import { appendFileSync, readdirSync, readFileSync } from "node:fs";

const directory = "screenshots/lighthouse";
const reports = readdirSync(directory)
  .filter((file) => file.endsWith(".json") && file !== "manifest.json")
  .map((file) => JSON.parse(readFileSync(`${directory}/${file}`, "utf8")));

if (!reports.length) throw new Error("No Lighthouse reports were generated");

const lines = [
  "## Lighthouse lab measurements",
  "",
  "| Page | Form factor | Performance | Accessibility | Best practices | SEO | LCP (ms) | CLS |",
  "| --- | --- | --- | --- | --- | --- | --- | --- |",
];
for (const { requestedUrl, configSettings, categories, audits } of reports) {
  const scores = ["performance", "accessibility", "best-practices", "seo"].map((id) => {
    const score = categories[id]?.score;
    return typeof score === "number" ? Math.round(score * 100) : "n/a";
  });
  const lcp = audits["largest-contentful-paint"]?.numericValue?.toFixed(0) ?? "n/a";
  const cls = audits["cumulative-layout-shift"]?.numericValue?.toFixed(3) ?? "n/a";
  lines.push(
    `| ${new URL(requestedUrl).pathname} | ${configSettings.formFactor} | ${scores.join(" | ")} | ${lcp} | ${cls} |`,
  );
}
lines.push("", "These are single lab navigations. Field INP requires real visitor data.", "");
const summary = lines.join("\n");
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
