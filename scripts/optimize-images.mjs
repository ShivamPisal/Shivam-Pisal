// Generates responsive WebP images from the original PNG sources.
// Run with `npm run images` after adding or replacing an image.
//
// Originals stay in src/assets (they are not bundled unless imported);
// output goes to src/assets/optimized as <name>-<width>.webp, which
// src/utils/responsiveImage.js picks up automatically.
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "src/assets/optimized");

// name -> source file and widths to emit (largest should not exceed source width)
const jobs = [
  { name: "profile-photo", src: "src/assets/profile-photo-cutout-cropped.png", widths: [448, 672, 896], quality: 80 },
  { name: "smart-serve", src: "src/assets/projects/smart-serve-dashboard-16x9.png", widths: [640, 1024, 1600] },
  { name: "portfolio-homepage", src: "src/assets/projects/portfolio-homepage-demo-16x9.png", widths: [640, 1024, 1600] },
  { name: "industrial-inspection", src: "src/assets/projects/industrial-inspection-platform-demo.png", widths: [640, 1024, 1600] },
  { name: "document-qa", src: "src/assets/projects/document-qa-assistant-demo.png", widths: [640, 1024, 1600] },
  { name: "health-records", src: "src/assets/projects/personal-health-records-demo.png", widths: [640, 1024, 1600] },
  { name: "cloud-feedback", src: "src/assets/projects/cloud-feedback-dashboard-demo.png", widths: [640, 1024, 1600] },
  { name: "logo-cloudtrim", src: "src/assets/logos/cloudtrim-technologies-logo.png", widths: [160], quality: 90 },
  { name: "logo-sit", src: "src/assets/logos/sit-logo.png", widths: [160], quality: 90 },
  { name: "logo-mindscript", src: "src/assets/logos/mindscript-logo.png", widths: [160], quality: 90 },
  { name: "logo-aws", src: "src/assets/logos/aws-logo.png", widths: [160], quality: 90 },
  { name: "logo-scaler", src: "src/assets/logos/scaler-logo.png", widths: [160], quality: 90 },
  { name: "logo-udemy", src: "src/assets/logos/udemy-logo.png", widths: [91], quality: 90 },
];

// Public files are served at fixed URLs (favicon, manifest, OG image).
const publicJobs = [
  { out: "public/sp-logo-192.png", src: "public/sp-logo-violet.png", width: 192, format: "png" },
  { out: "public/sp-logo-512.png", src: "public/sp-logo-violet.png", width: 512, format: "png" },
  { out: "public/sp-logo-112.webp", src: "public/sp-logo-violet.png", width: 112, format: "webp" },
  { out: "public/linkedin-thumbnail.jpg", src: "public/linkedin-thumbnail.png", width: 1200, format: "jpeg" },
  // Profile photo for structured data (schema.org Person.image).
  { out: "public/shivam-pisal.jpg", src: "src/assets/profile-photo-cutout-cropped.png", width: 600, format: "jpeg" },
];

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

for (const job of jobs) {
  const input = path.join(root, job.src);
  const { width: srcWidth } = await sharp(input).metadata();
  for (const width of job.widths) {
    const target = Math.min(width, srcWidth);
    const file = path.join(outDir, `${job.name}-${target}.webp`);
    await sharp(input)
      .resize({ width: target, withoutEnlargement: true })
      .webp({ quality: job.quality ?? 76, effort: 6 })
      .toFile(file);
  }
}

for (const job of publicJobs) {
  const pipeline = sharp(path.join(root, job.src)).resize({ width: job.width, withoutEnlargement: true });
  if (job.format === "png") pipeline.png({ compressionLevel: 9, palette: true });
  if (job.format === "webp") pipeline.webp({ quality: 90 });
  if (job.format === "jpeg") pipeline.flatten({ background: "#0d1014" }).jpeg({ quality: 84, mozjpeg: true });
  await pipeline.toFile(path.join(root, job.out));
}

const files = await readdir(outDir);
console.log(`Wrote ${files.length} images to src/assets/optimized and ${publicJobs.length} to public/`);
