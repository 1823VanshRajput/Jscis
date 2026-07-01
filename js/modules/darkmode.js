/**
 * darkmode.js — theme toggle with system preference + persistence.
 * The initial theme is applied inline in <head> to avoid flash; this module
 * wires up the toggle button and keeps state in sync.
 */

import { CONFIG } from "../core/config.js";
import { qsa, on, storage } from "../core/helpers.js";

const KEY = CONFIG.storageKeys.theme;

function apply(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  qsa(".theme-toggle").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(theme === "dark"));
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  });
}

export function initDarkMode() {
  const stored = storage.get(KEY);
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let theme = stored || (systemDark ? "dark" : "light");
  apply(theme);

  qsa(".theme-toggle").forEach((btn) => {
    on(btn, "click", () => {
      theme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(theme);
      storage.set(KEY, theme);
    });
  });

  // React to OS changes when the user hasn't chosen explicitly.
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!storage.get(KEY)) apply(e.matches ? "dark" : "light");
  });
}
