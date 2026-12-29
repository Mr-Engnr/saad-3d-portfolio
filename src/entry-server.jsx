import { renderToString } from "react-dom/server";
import App from "./App";
import CaseStudyPage from "./components/CaseStudyPage";

// The site's pages, by name. scripts/build.mjs prerenders each one.
const pages = { home: App, caseStudy: CaseStudyPage };
export function render(name = "home") {
  const Page = pages[name];
  return renderToString(<Page />);
}
