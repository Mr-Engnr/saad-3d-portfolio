import "./index.css";
import { initializeNavigation } from "./navigation";
import { initializeCarousels } from "./carousel";
import { initializeReveal } from "./reveal";
import { initializeZoom } from "./zoom";
import { initializeHoverLoops } from "./hoverloop";
import { initializeRotators } from "./rotator";
import { initializeStories } from "./story";
import { initializeAnalytics } from "./analytics";

// React authors the page and renders it at build time. Production only needs
// small plain-DOM enhancements (menu, carousel, scroll reveal, screenshot
// zoom, hover loop, review rotator, stories, click tracking); it does not download or hydrate React.
if (import.meta.env.DEV) {
  import("./development.jsx");
} else {
  initializeNavigation();
  initializeCarousels();
  initializeReveal();
  initializeZoom();
  initializeHoverLoops();
  initializeRotators();
  initializeStories();
  initializeAnalytics();
}
