# Earthdata Conductor Landing Page

A lightweight, static landing page built with [NASA Terra UI Components](https://github.com/nasa/terra-ui-components) (`@nasa-terra/components`) and the Horizon Design System. Designed for poster QR visitors to take the feedback survey, preview the Earthdata Conductor concept, and explore [NASA Earthdata MCP](https://github.com/nasa/earthdata-mcp).

## Configuration

Update `googleSurveyUrl` (and optionally `earthdataMcpRepoUrl`) in [`config.js`](./config.js) before deploying.

## Local Preview

Because the page uses ES modules, serve the folder with any static file server:

```bash
npx serve .
```

## Deployment

Upload or point any static host (GitHub Pages, Netlify, Vercel, S3, etc.) at this directory — no build step is required.
