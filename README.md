# Website exported from Pelagornis Design

This is a deployable React + Vite project. Each Design screen is a folder:

- `/` — Landing
- `/product/` — Product
- `/contact/` — Contact

The first screen is served at `/`. A link written as `#product` is published as `/product/` when a screen has that name. Each folder has its own `index.html`. The project includes SPA fallback configuration for Vercel and Netlify. Editor canvas controls and the Preview toolbar are not included in the website. The selected Design color mode (`light`) is applied to RefineUI tokens.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

Deploy the project directory to Vercel or Netlify, or push it to a connected Git repository.
