/**
 * animations.js — IntersectionObserver scroll reveal + lazy image loading.
 */

import { qsa, prefersReducedMotion } from "../core/helpers.js";

export function initScrollAnimations() {
  const items = qsa("[data-animate]");
  if (!items.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute("data-delay");
          if (delay) entry.target.style.setProperty("--delay", `${delay}ms`);
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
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
