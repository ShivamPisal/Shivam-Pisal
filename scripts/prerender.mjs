// Post-build step (npm run build):
// 1. Render the app to HTML and inject it into dist/index.html, so crawlers and
//    no-JS visitors get the full content; the browser then hydrates it.
// 2. Stamp sitemap.xml with the build date.
import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const serverEntry = path.join(root, "dist-server/entry-server.js");

const { render } = await import(pathToFileURL(serverEntry).href);
const appHtml = await render();

const indexPath = path.join(dist, "index.html");
let page = await readFile(indexPath, "utf8");
const placeholder = '<div id="app"></div>';
if (!page.includes(placeholder)) throw new Error("index.html has no empty #app placeholder");
// (React 19 already emits <link rel="preload"> for the fetchPriority="high" hero photo.)
page = page.replace(placeholder, `<div id="app">${appHtml}</div>`);
await writeFile(indexPath, page);

const today = new Date().toISOString().slice(0, 10);
const sitemapPath = path.join(dist, "sitemap.xml");
const sitemap = await readFile(sitemapPath, "utf8");
await writeFile(sitemapPath, sitemap.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${today}</lastmod>`));

await rm(path.join(root, "dist-server"), { recursive: true, force: true });
console.log(`Prerendered ${Math.round(appHtml.length / 1024)} KB of HTML into dist/index.html`);
