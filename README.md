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

Preview the production build locally.

```bash
npm run preview
```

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
