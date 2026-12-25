import { build, createServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { site } from "../src/site.js";

const robots =
  "User-agent: *\nAllow: /\n\nSitemap: " + site.url + "sitemap.xml\n";
const today = new Date().toISOString().slice(0, 10);
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  [site.url, site.url + site.caseStudy.path]
    .map((loc) => `<url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`)
    .join("") +
  "</urlset>\n";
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
  const fill = (template, page) =>
    template.replace(
      '<div id="root"></div>',
      () => '<div id="root">' + render(page) + "</div>",
    );
  await writeFile("dist/index.html", fill(html, "home"));
  await mkdir(`dist/${site.caseStudy.path}`, { recursive: true });
  await writeFile(
    `dist/${site.caseStudy.path}index.html`,
    fill(caseStudyHead(html), "caseStudy"),
  );
  console.log(
    "Prerendered the home and case study pages, metadata, robots.txt, sitemap.xml, and llms.txt.",
  );
} finally {
  await server.close();
}

// The case study page reuses the built index.html shell with its own title,
// description, canonical, share text and JSON-LD. Every swap must match, so a
// change in index.html that breaks one fails the build.
function caseStudyHead(html) {
  const { title, description, path, name } = site.caseStudy;
  const url = site.url + path;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": url + "#case-study",
    url,
    name,
    description,
    creator: { "@type": "Person", "@id": site.url + "#person", name: site.name },
  };
  const swaps = [
    [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
    [/(<meta name="description" content=")[^"]*/, `$1${description}`],
    [/(<link rel="canonical" href=")[^"]*/, `$1${url}`],
    [/(<meta property="og:type" content=")[^"]*/, "$1article"],
    [/(<meta property="og:title" content=")[^"]*/, `$1${title}`],
    [/(<meta property="og:description" content=")[^"]*/, `$1${description}`],
    [/(<meta property="og:url" content=")[^"]*/, `$1${url}`],
    [/(<meta name="twitter:title" content=")[^"]*/, `$1${title}`],
    [/(<meta name="twitter:description" content=")[^"]*/, `$1${description}`],
    [
      /(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/,
      `$1${JSON.stringify(schema)}$2`,
    ],
  ];
  return swaps.reduce((page, [pattern, value]) => {
    if (!pattern.test(page)) throw new Error(`Case study head: no ${pattern}`);
    return page.replace(pattern, value);
  }, html);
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
    `- Rating: ${reviewSummary.average} on ${reviewSummary.platform}${site.fiverr ? ` (${site.fiverr})` : ""}`,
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
    `Case study: ${url(site.caseStudy.path)}${flagship.url ? `. Public site: ${flagship.url}` : ""}`,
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
    "## Building now (own products in progress)",
    "",
    ...buildingNow.map((p) => item(p.name, `${p.does} Status: ${p.status.toLowerCase()}. Works today: ${p.works} Next: ${p.next}`, p.url)),
    "",
    "## Engineering background",
    "",
    ...projects.map((p) => item(p.name, p.description, p.url)),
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
