// Post-build step (npm run build):
// 1. Render the app to HTML and inject it into dist/index.html, so crawlers and
//    no-JS visitors get the full content; the browser then hydrates it.
// 2. Stamp sitemap.xml with the build date.
import { createHash } from "node:crypto";
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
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

// Preload the Latin subset of Outfit so it is ready before first paint. Without it the
// page first renders in the system fallback font; on Linux/Android that font is wider,
// and swapping to Outfit shifts the layout (CLS 0.12 measured in CI).
const fontFile = (await readdir(path.join(dist, "assets"))).find((f) =>
  /^outfit-latin-wght-normal-.*\.woff2$/.test(f),
);
if (!fontFile) throw new Error("Outfit latin woff2 not found in dist/assets");
page = page.replace(
  "</head>",
  `  <link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin />\n  </head>`,
);

// Every inline executable script must be allowed by hash in the CSP (vercel.json),
// otherwise the browser blocks it in production. Fail the build instead.
const csp = JSON.parse(await readFile(path.join(root, "vercel.json"), "utf8"))
  .headers.flatMap((rule) => rule.headers)
  .find((h) => h.key === "Content-Security-Policy").value;
for (const [, attrs, body] of page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
  if (/\bsrc=|application\/ld\+json/.test(attrs)) continue;
  const hash = `'sha256-${createHash("sha256").update(body).digest("base64")}'`;
  if (!csp.includes(hash)) {
    throw new Error(`Inline script not allowed by the CSP in vercel.json. Add ${hash} to script-src.`);
  }
}
await writeFile(indexPath, page);

const today = new Date().toISOString().slice(0, 10);
const sitemapPath = path.join(dist, "sitemap.xml");
const sitemap = await readFile(sitemapPath, "utf8");
await writeFile(sitemapPath, sitemap.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${today}</lastmod>`));

await rm(path.join(root, "dist-server"), { recursive: true, force: true });
console.log(`Prerendered ${Math.round(appHtml.length / 1024)} KB of HTML into dist/index.html`);
