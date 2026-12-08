# Samuel Thaka - Portfolio

A personal portfolio built with React and Vite to showcase software projects, professional experience, education, and technical skills.

**Live site:** [samthaka.github.io/portfolio](https://samthaka.github.io/portfolio/)

## Run locally

Requires Node.js 20 or later.

```sh
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Build and preview

```sh
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deployment

The site is deployed to GitHub Pages with the workflow in `.github/workflows/deploy.yml`. Every push to `main` installs dependencies, builds the site, and deploys `dist/`.

To enable deployment for a repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The workflow uses Node.js 20 and `npm ci`.

## Updating portfolio content

- Edit project, experience, education, and skills content in `src/App.jsx`.
- Edit page metadata, including the title and description, in `index.html`.
- Place static images and other public assets in `public/`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run lint` | Lint the project with Oxlint |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
