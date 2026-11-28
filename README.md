# My New Portfolio

A modern animated React portfolio showcasing my projects, skills, experience, resume, and contact information.

## Overview

This portfolio is built as a premium single-page developer portfolio with smooth animations, responsive layouts, dark/light theme support, project previews, and a polished contact experience.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- React Icons

## Features

- Responsive single-page portfolio design
- Premium animated UI and section reveals
- Dark and light theme toggle
- Smooth navbar scrolling
- Custom animated cursor on desktop
- Featured project spotlight
- Project showcase with demo previews
- Skills grouped by category
- Experience, education, and certification timelines
- Resume preview and download
- Contact form with direct social links

## Project Structure

```text
src/
  assets/          Original images (sources) and optimized/ WebP output
  components/      Reusable UI components
  data/            Portfolio content (portfolioData.js) and display metadata (sectionMeta.js)
  pages/           Page shell that composes the sections
  sections/        One component per page section (Hero, Projects, Contact, ...)
  utils/           Helper utilities
scripts/
  optimize-images.mjs   Generates responsive WebP images
public/
  resume.pdf       Resume served at /resume.pdf
```

## Getting Started

Clone the repository and install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

## Build

Create a production build.

```bash
npm run build
```

The build has three steps:

1. `vite build` builds the client bundle into `dist/`.
2. `vite build --ssr src/entry-server.jsx` builds a server render of the app.
3. `scripts/prerender.mjs` renders the full page to HTML, injects it into `dist/index.html` (the browser then hydrates it), stamps `sitemap.xml`, and **fails the build if an inline script isn't allowed by the Content-Security-Policy** in `vercel.json`.

Preview the production build locally. It serves the same security headers as production.

```bash
npm run preview
```

## Security headers

`vercel.json` sets a Content-Security-Policy, HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and immutable caching for `/assets`. If you change the inline theme script in `index.html`, the build prints the new hash to add to `script-src`.

## Continuous integration

`.github/workflows/ci.yml` runs on every pull request: lint, build, then Lighthouse CI (`lighthouserc.json`). It fails if performance drops below 85 or accessibility, best practices or SEO drop below 95. Dependabot (`.github/dependabot.yml`) opens weekly dependency update PRs.

## Deployment

This project is ready to deploy on Vercel.

Recommended Vercel settings:

```text
Framework Preset: Vite
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

## Customization

Most portfolio content is stored in:

```text
src/data/portfolioData.js
```

Update this file to modify navigation links, experience, education, certifications, skills, and project details.

### Images

Add or replace the original PNG in `src/assets/`, register it in `scripts/optimize-images.mjs`, then run:

```bash
npm run images
```

This writes resized WebP files to `src/assets/optimized/`. Reference them with `responsiveImage("<name>")` from `src/utils/responsiveImage.js`.

### Resume

Replace `public/resume.pdf`. It is served at a fixed URL (`/resume.pdf`), so links shared elsewhere keep working.

### Code quality

```bash
npm run lint
```

## Author

Shivam Pisal
