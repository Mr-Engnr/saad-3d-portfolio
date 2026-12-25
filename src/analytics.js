// Click tracking for the links that matter: Book a call, Resume, Fiverr and
// email. One listener covers every such link on every page; `where` is the part
// of the page it was in. Sent as Vercel Web Analytics custom events, which are
// only recorded on a Vercel Pro plan (Hobby counts page views only). No
// cookies and nothing about the visitor is sent.
import { site } from "./site";

const TARGETS = [
  ["Book a call", (href) => href.startsWith(site.calendly)],
  ["Resume", (href) => href.endsWith(site.resume)],
  ["Fiverr", (href) => href.startsWith(site.fiverr)],
  ["Email", (href) => href.startsWith("mailto:")],
];

function placeOf(link) {
  if (link.closest(".site-header")) return "header";
  if (link.closest(".launch-story")) return "leak-story";
  if (link.closest(".case-page")) return "case-study-page";
  const id = link.closest("section[id]")?.id;
  return id === "top" ? "hero" : id || "footer";
}

export function initializeAnalytics() {
  const onClick = (event) => {
    if (event.type === "auxclick" && event.button !== 1) return;
    const link = event.target.closest?.("a[href]");
    const match = link && TARGETS.find(([, test]) => test(link.href));
    if (!match) return;
    window.va?.("event", { name: match[0], data: { where: placeOf(link) } });
  };
  document.addEventListener("click", onClick);
  document.addEventListener("auxclick", onClick); // middle click
  return () => {
    document.removeEventListener("click", onClick);
    document.removeEventListener("auxclick", onClick);
  };
}
