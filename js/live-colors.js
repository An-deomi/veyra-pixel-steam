/* Veyra Pixel — Folder-agnostic zero-restart live palette sync */
(() => {
  "use strict";

  if (window.__veyraPixelLiveSync) return;
  window.__veyraPixelLiveSync = true;

  const STYLE_ID = "veyra-pixel-live-colors";
  const REFRESH_MS = 1500;

  function buildSources() {
    const urls = [];
    try {
      urls.push(new URL("../css/colors.css", import.meta.url).href);
    } catch (_err) {
      // Fallback below when import.meta.url is unavailable
    }
    const themeFolder =
      window.PLUGIN_LIST?.core?.activeTheme?.native || "Veyra-Pixel";
    urls.push(
      `https://millennium.host/v1/themes/${themeFolder}/css/colors.css`,
      `https://steamloopback.host/skins/${themeFolder}/css/colors.css`,
    );
    return [...new Set(urls)];
  }

  const SOURCES = buildSources();
  let lastCss = "";

  function ensureStyleEl() {
    const head = document.head || document.documentElement;
    if (!head) return null;
    let el = document.getElementById(STYLE_ID);
    if (!el) {
      el = document.createElement("style");
      el.id = STYLE_ID;
      head.appendChild(el);
    } else if (head.lastElementChild !== el) {
      head.appendChild(el);
    }
    return el;
  }

  async function fetchColors() {
    for (const url of SOURCES) {
      try {
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) continue;
        const text = await res.text();
        if (
          !text.includes("--vp-accent") ||
          text.trim().toLowerCase().startsWith("<html")
        ) {
          continue;
        }
        return text;
      } catch (_err) {
        continue;
      }
    }
    return null;
  }

  async function refresh() {
    const css = await fetchColors();
    if (!css || css === lastCss) return;
    const el = ensureStyleEl();
    if (!el) return;
    el.textContent = css;
    lastCss = css;
  }

  refresh();

  setInterval(() => {
    if (!document.hidden) {
      refresh();
    }
  }, REFRESH_MS);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      refresh();
    }
  });
})();
