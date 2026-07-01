/**
 * animations.js — IntersectionObserver scroll reveal + lazy image loading.
 */

import { qsa, prefersReducedMotion } from "../core/helpers.js";

let revealObserver = null;
let reduceMotion = false;

function reveal(el) {
  const delay = el.getAttribute("data-delay");
  if (delay) el.style.setProperty("--delay", `${delay}ms`);
  el.classList.add("is-visible");
}

/**
 * Observe one or more [data-animate] elements (and any [data-animate]
 * descendants). Safe to call repeatedly and for content injected after the
 * initial page load — that is what keeps dynamically rendered cards visible.
 */
export function observeAnimated(scope = document) {
  const roots = scope instanceof Element && scope.hasAttribute("data-animate")
    ? [scope, ...qsa("[data-animate]", scope)]
    : qsa("[data-animate]", scope);

  roots.forEach((el) => {
    if (el.dataset.animateBound) return;
    el.dataset.animateBound = "1";
    if (reduceMotion || !revealObserver) reveal(el);
    else revealObserver.observe(el);
  });
}

export function initScrollAnimations() {
  reduceMotion = prefersReducedMotion() || !("IntersectionObserver" in window);

  if (!reduceMotion) {
    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
  }

  observeAnimated(document);

  // Auto-observe [data-animate] elements added later (e.g. rendered cards).
  if ("MutationObserver" in window) {
    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) observeAnimated(node);
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
}

/** Lazy-load images marked with data-src. */
export function initLazyLoad() {
  const images = qsa("img[data-src]");
  if (!images.length) return;

  const load = (img) => {
    img.src = img.getAttribute("data-src");
    const srcset = img.getAttribute("data-srcset");
    if (srcset) img.srcset = srcset;
    img.removeAttribute("data-src");
    img.classList.add("is-loaded");
  };

  if (!("IntersectionObserver" in window)) {
    images.forEach(load);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          load(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "200px" }
  );

  images.forEach((img) => observer.observe(img));
}
