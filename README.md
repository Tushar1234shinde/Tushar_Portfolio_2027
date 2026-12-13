# Tushar Shinde — Developer Portfolio

A responsive, single-page portfolio for Java and full-stack developer Tushar Shinde.

**Live site:** [tushar-portfolio-2027.vercel.app](https://tushar-portfolio-2027.vercel.app/)

## Features

- Sections for About, Skills, Projects, Experience, Certifications, and Contact
- Dark and light themes, with the preference saved in the browser
- Sakura petal animation that respects reduced-motion preferences
- Project previews and downloadable, role-specific resumes
- Responsive layout and accessible navigation

## Tech stack

- React 19 and TypeScript
- Vite 8
- Custom CSS
- `sakura-js` for the petal animation

## Run locally

Requires Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Vite prints the local development URL after the server starts.

## Build and preview

```bash
pnpm build
pnpm preview
```

The production build is written to `dist/`.

## Deploy on Vercel

Import this repository in Vercel and use:

- **Framework preset:** Vite
- **Install command:** `pnpm install`
- **Build command:** `pnpm build`
- **Output directory:** `dist`

Vercel can deploy subsequent pushes to the connected branch automatically. Public images, project previews, and resumes are stored under `public/`; image files are configured as regular Git files so deployments include their actual contents.
