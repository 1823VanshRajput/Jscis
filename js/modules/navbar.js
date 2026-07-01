/**
 * navbar.js — sticky navbar behavior: mobile drawer, dropdown toggles,
 * scroll shadow, scroll progress bar, and active link highlighting.
 */

import { qs, qsa, on, rafThrottle } from "../core/helpers.js";

export function initNavbar() {
  const navbar = qs(".navbar");
  if (!navbar) return;

  const toggle = qs(".navbar__toggle");
  const menu = qs(".navbar__menu");
  const backdrop = qs(".navbar__backdrop");

  const closeMenu = () => {
    toggle?.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
    menu?.classList.remove("is-open");
    backdrop?.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  const openMenu = () => {
    toggle?.classList.add("is-open");
    toggle?.setAttribute("aria-expanded", "true");
    menu?.classList.add("is-open");
    backdrop?.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  on(toggle, "click", () => {
    if (menu?.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  on(backdrop, "click", closeMenu);

  // Mobile dropdown accordions
  qsa(".navbar__item--has-dropdown").forEach((item) => {
    const link = qs(".navbar__link", item);
    on(link, "click", (e) => {
      if (window.innerWidth <= 991) {
        e.preventDefault();
        item.classList.toggle("is-expanded");
      }
    });
  });

  // Close drawer when a real link is clicked
  qsa(".navbar__menu a").forEach((a) => {
    on(a, "click", () => {
      if (!a.closest(".navbar__item--has-dropdown") || a.getAttribute("href")?.includes(".html")) {
        closeMenu();
      }
    });
  });

  on(window, "resize", () => {
    if (window.innerWidth > 991) closeMenu();
  });

  // Scroll shadow
  const onScroll = rafThrottle(() => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 8);
  });
  on(window, "scroll", onScroll, { passive: true });
  onScroll();

  highlightActiveLink();
}

/** Highlight the nav link matching the current page. */
function highlightActiveLink() {
  const current =
    window.location.pathname.split("/").pop() || "index.html";
  qsa(".navbar__link[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#")) return;
    const target = href.split("/").pop();
    if (target === current) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
      link.closest(".navbar__item--has-dropdown")?.querySelector(".navbar__link")?.classList.add("is-active");
    }
  });
}

/** Scroll progress bar (top of page). */
export function initScrollProgress() {
  const bar = qs(".scroll-progress");
  if (!bar) return;
  const update = rafThrottle(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    bar.style.width = `${progress}%`;
  });
  on(window, "scroll", update, { passive: true });
  on(window, "resize", update);
  update();
}
