import { LANDING_CONFIG } from "./config.js";

/**
 * Applies LANDING_CONFIG values to all data-bound elements in the document.
 */
export function applyLandingConfig(root, config = LANDING_CONFIG) {
  const surveyLinks = root.querySelectorAll("[data-survey-link]");
  for (const link of surveyLinks) {
    link.setAttribute("href", config.googleSurveyUrl);
  }

  const surveyCtaElements = root.querySelectorAll("[data-survey-cta-label]");
  for (const el of surveyCtaElements) {
    el.textContent = config.surveyCtaLabel;
  }

  const mcpRepoLinks = root.querySelectorAll("[data-mcp-repo-link]");
  for (const link of mcpRepoLinks) {
    link.setAttribute("href", config.earthdataMcpRepoUrl);
  }

  const portalLinks = root.querySelectorAll("[data-earthdata-portal-link]");
  for (const link of portalLinks) {
    link.setAttribute("href", config.earthdataPortalUrl);
  }
}

/**
 * Wires up the native <dialog> screenshot lightbox so visitors can tap
 * any example screenshot to inspect it at full size.
 */
export function wireLightbox(root) {
  const dialog = root.querySelector("#screenshot-lightbox");
  if (!dialog || typeof dialog.showModal !== "function") return;

  const dialogImg = dialog.querySelector("[data-lightbox-img]");
  const dialogCaption = dialog.querySelector("[data-lightbox-caption]");
  const closeBtn = dialog.querySelector("[data-lightbox-close]");
  const triggers = root.querySelectorAll("[data-lightbox-trigger]");

  for (const trigger of triggers) {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector("img");
      if (!img || !dialogImg) return;

      dialogImg.src = img.currentSrc || img.src;
      dialogImg.alt = img.alt;
      if (dialogCaption) {
        dialogCaption.textContent =
          trigger.getAttribute("data-lightbox-caption") || img.alt;
      }
      dialog.showModal();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => dialog.close());
  }

  // Fallback light-dismiss for browsers without `closedby="any"` support.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

export function initLandingPage(root = document, config = LANDING_CONFIG) {
  applyLandingConfig(root, config);
  wireLightbox(root);
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initLandingPage());
  } else {
    initLandingPage();
  }
}
