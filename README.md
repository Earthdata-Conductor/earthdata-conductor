# Earthdata Conductor Landing Page

A lightweight, static landing page built with [NASA Terra UI Components](https://github.com/nasa/terra-ui-components) (`@nasa-terra/components`) and the Horizon Design System.

## Configuration

Update `mcpServerUrl` and `googleSurveyUrl` in [`config.js`](./config.js) before deploying.

## Local Preview

Because the page uses ES modules, serve the folder with any static file server:

```bash
npx serve landing
```

## Deployment

Upload or point any static host (GitHub Pages, Netlify, Vercel, S3, etc.) at the `landing/` directory — no build step is required.
