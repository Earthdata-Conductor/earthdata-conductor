import { LANDING_CONFIG } from "./config.js";

/**
 * Builds the standard remote MCP JSON configuration snippet for clients
 * such as Cursor, VS Code, and generic MCP hosts.
 */
export function buildMcpJsonConfig(
  mcpServerUrl,
  serverName = LANDING_CONFIG.serverName,
) {
  return JSON.stringify(
    {
      mcpServers: {
        [serverName]: {
          url: mcpServerUrl,
        },
      },
    },
    null,
    2,
  );
}

/**
 * Builds the CLI command for adding the remote MCP server in Claude Code.
 */
export function buildClaudeCodeCommand(
  mcpServerUrl,
  serverName = LANDING_CONFIG.serverName,
) {
  return `claude mcp add --transport http ${serverName} ${mcpServerUrl}`;
}

/**
 * Copies text to the clipboard using the async Clipboard API.
 */
export async function copyToClipboard(text, clipboard = navigator?.clipboard) {
  if (!clipboard?.writeText) {
    return false;
  }
  await clipboard.writeText(text);
  return true;
}

/**
 * Applies LANDING_CONFIG values to all data-bound elements in the document.
 */
export function applyLandingConfig(root, config = LANDING_CONFIG) {
  const mcpUrlElements = root.querySelectorAll("[data-mcp-url]");
  for (const el of mcpUrlElements) {
    el.textContent = config.mcpServerUrl;
  }

  const surveyLinks = root.querySelectorAll("[data-survey-link]");
  for (const link of surveyLinks) {
    link.setAttribute("href", config.googleSurveyUrl);
  }

  const bannerText = root.querySelector("[data-survey-banner-text]");
  if (bannerText) {
    bannerText.textContent = config.surveyBannerText;
  }

  const surveyCtaElements = root.querySelectorAll("[data-survey-cta-label]");
  for (const el of surveyCtaElements) {
    el.textContent = config.surveyCtaLabel;
  }

  const jsonSnippet = root.querySelector("[data-mcp-json]");
  if (jsonSnippet) {
    jsonSnippet.textContent = buildMcpJsonConfig(
      config.mcpServerUrl,
      config.serverName,
    );
  }

  const claudeCliSnippet = root.querySelector("[data-claude-cli]");
  if (claudeCliSnippet) {
    claudeCliSnippet.textContent = buildClaudeCodeCommand(
      config.mcpServerUrl,
      config.serverName,
    );
  }
}

/**
 * Attaches click handlers to copy buttons using data-copy-target selectors.
 */
export function wireCopyButtons(
  root,
  { copyFn = copyToClipboard, resetDelayMs = 2000 } = {},
) {
  const buttons = root.querySelectorAll("[data-copy-target]");
  for (const button of buttons) {
    button.addEventListener("click", async () => {
      const targetSelector = button.getAttribute("data-copy-target");
      const target = targetSelector ? root.querySelector(targetSelector) : null;
      const text = target?.textContent?.trim();
      if (!text) return;

      const labelEl = button.querySelector("[data-copy-label]");
      const defaultLabel = labelEl?.textContent ?? "Copy";

      try {
        const copied = await copyFn(text);
        if (copied && labelEl) {
          labelEl.textContent = "Copied";
          setTimeout(() => {
            labelEl.textContent = defaultLabel;
          }, resetDelayMs);
        }
      } catch {
        // Ignore clipboard permission errors silently
      }
    });
  }
}

export function initLandingPage(root = document, config = LANDING_CONFIG) {
  applyLandingConfig(root, config);
  wireCopyButtons(root);
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initLandingPage());
  } else {
    initLandingPage();
  }
}
