// Static site: copies site/ to dist/ unchanged. No framework, no bundler.
import { cp, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await cp("site", "dist", { recursive: true });
console.log("Copied site/ to dist/");
