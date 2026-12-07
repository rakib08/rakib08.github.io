# Rakib Uddin — Developer Portfolio

A responsive, single-page developer portfolio built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and Lucide React. It is configured for deployment to the GitHub Pages repository `rakib08.github.io`.

## Requirements

- Node.js 22 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The generated static site is placed in `dist/`.

## Deploy to GitHub Pages

1. Create a public GitHub repository named **rakib08.github.io** under the `rakib08` account.
2. Push the contents of this project to the repository's `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions** as the source.
5. The included workflow `.github/workflows/deploy.yml` will build and deploy the site on each push to `main`.
6. After the workflow completes, the site should be available at `https://rakib08.github.io`.

This is a root-domain Pages repository, so Vite's `base: '/'` is intentional.

## Personal assets

- `public/images/profile.webp` — supplied profile photograph.
- `public/Rakib-Uddin-Resume.pdf` — supplied resume, linked from the hero and navigation.

Replace either file with an updated version using the same filename to keep the existing links working.

## GitHub statistics

The GitHub section calls GitHub's public REST API from the browser. If the API is rate-limited or unavailable, the page falls back to the repository count and language list from the supplied profile report. No personal access token is used or exposed.

## Before publishing

- Verify that the phone number is intended for public display.
- Check all project repository permissions and descriptions.
- Review the resume PDF for any personal details you do not want public.
- Test the site on mobile and desktop.

Rakib
