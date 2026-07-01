/**
 * scrolltop.js — back-to-top button + smooth in-page anchor scrolling.
 */

import { qs, qsa, on, rafThrottle } from "../core/helpers.js";

export function initBackToTop() {
  const btn = qs(".back-to-top");
  if (!btn) return;

  const toggle = rafThrottle(() => {
    btn.classList.toggle("is-visible", window.scrollY > 480);
  });
  on(window, "scroll", toggle, { passive: true });
  on(btn, "click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  toggle();
}

export function initSmoothAnchors() {
  qsa('a[href^="#"]').forEach((link) => {
    on(link, "click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#" || id.length < 2) return;
      const target = qs(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  });
}
