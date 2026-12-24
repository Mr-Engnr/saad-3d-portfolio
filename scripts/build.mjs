import { build, createServer } from "vite";
import { readFile, writeFile } from "node:fs/promises";
import { site } from "../src/site.js";

const robots =
  "User-agent: *\nAllow: /\n\nSitemap: " + site.url + "sitemap.xml\n";
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
  site.url +
  "</loc><lastmod>" +
  new Date().toISOString().slice(0, 10) +
  "</lastmod></url></urlset>\n";
await writeFile("public/robots.txt", robots);
await writeFile("public/sitemap.xml", sitemap);
await build();
const server = await createServer({
  mode: "production",
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { render } = await server.ssrLoadModule("/src/entry-server.jsx");
  const data = await server.ssrLoadModule("/src/constants/index.js");
  await writeFile("dist/llms.txt", buildLlmsTxt(data));
  const html = await readFile("dist/index.html", "utf8");
  await writeFile(
    "dist/index.html",
    html.replace(
      '<div id="root"></div>',
      '<div id="root">' + render() + "</div>",
    ),
  );
  console.log(
    "Prerendered portfolio HTML, metadata, robots.txt, sitemap.xml, and llms.txt.",
  );
} finally {
  await server.close();
}

// llms.txt (https://llmstxt.org): a plain-text summary for AI assistants and
// AI search, generated from the same data as the page so it never drifts.
// Published content only: the constants already exclude unpublished work, and
// nothing here reads docs-private/.
function buildLlmsTxt({
  blackRockCaseStudy: flagship,
  fxTradingAgent: fx,
  aiProducts,
  clientProjects,
  buildingNow,
  projects,
  additionalProjects,
  experiences,
  processSteps,
  reviewSummary,
}) {
  const url = (path = "") => new URL(path, site.url).href;
  const item = (name, text, link) =>
    `- ${link ? `[${name}](${link})` : name}: ${text}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `- Book a free 30-minute call: ${site.calendly}`,
    `- Email: ${site.email}`,
    `- Résumé: ${url(site.resume.replace(/^\//, ""))}`,
    `- Rating: ${reviewSummary.average} from ${reviewSummary.count} ${reviewSummary.platform} reviews${site.fiverr ? ` (${site.fiverr})` : ""}`,
    "",
    "## How working together works",
    "",
    ...processSteps.map((step, i) => `${i + 1}. ${step.title}: ${step.detail}`),
    "",
    `## Flagship case study: ${flagship.name}`,
    "",
    flagship.summary,
    "",
    ...flagship.pieces.map((piece) =>
      item(piece.name, `${piece.line}${piece.status ? ` (${piece.status.toLowerCase()})` : ""}.`),
    ),
    "",
    `Case study: ${url(`#${flagship.slug}`)}${flagship.url ? `. Public site: ${flagship.url}` : ""}`,
    "",
    "## AI systems",
    "",
    item(fx.name, `${fx.summary} ${fx.engagement}`),
    ...aiProducts
      .filter((p) => p.published)
      .map((p) => item(p.name, p.description, p.url)),
    "",
    "## Client websites",
    "",
    ...clientProjects.map((p) => item(p.name, p.description, p.url)),
    "",
    "## Building now (own products, not launched yet)",
    "",
    ...buildingNow.map((p) => item(p.name, `${p.line} Status: ${p.status.toLowerCase()}.`)),
    "",
    "## Engineering background",
    "",
    ...projects.map((p) => item(p.name, p.description, p.url)),
    ...additionalProjects.map((p) => `- [${p.name}](${p.url})`),
    "",
    "## Experience",
    "",
    ...experiences.map((e) => `- ${e.role}, ${e.company} (${e.date})`),
    "",
    "## Links",
    "",
    `- Site: ${site.url}`,
    `- GitHub: ${site.github}`,
    `- LinkedIn: ${site.linkedin}`,
    "",
  ];
  return lines.join("\n");
}
