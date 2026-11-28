// Builds src/srcSet for the WebP files written by scripts/optimize-images.mjs
// (src/assets/optimized/<name>-<width>.webp).
const files = import.meta.glob("../assets/optimized/*.webp", {
  eager: true,
  import: "default",
});

const byName = {};
for (const [path, url] of Object.entries(files)) {
  const match = path.match(/\/([^/]+)-(\d+)\.webp$/);
  if (!match) continue;
  const [, name, width] = match;
  (byName[name] ??= []).push({ url, width: Number(width) });
}

export function responsiveImage(name) {
  const variants = (byName[name] ?? []).sort((a, b) => a.width - b.width);
  if (!variants.length) {
    throw new Error(`No optimized image named "${name}". Run npm run images.`);
  }
  const largest = variants[variants.length - 1];
  return {
    src: largest.url,
    srcSet: variants.map((v) => `${v.url} ${v.width}w`).join(", "),
  };
}
