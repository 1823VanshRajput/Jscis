/**
 * counter.js — animated number counters triggered on scroll into view.
 * Markup: <span data-counter="1240" data-suffix="+">0</span>
 */

import { qsa, prefersReducedMotion } from "../core/helpers.js";

function animate(el) {
  const target = parseFloat(el.getAttribute("data-counter")) || 0;
  const suffix = el.getAttribute("data-suffix") || "";
  const prefix = el.getAttribute("data-prefix") || "";
  const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
  const duration = 1600;

  if (prefersReducedMotion()) {
    el.textContent = prefix + target.toLocaleString() + suffix;
    return;
  }

  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    // easeOutExpo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const value = target * eased;
    el.textContent =
      prefix +
      value.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }) +
      suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initCounters() {
  const counters = qsa("[data-counter]");
  if (!counters.length) return;

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animate);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
}
