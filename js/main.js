/**
 * main.js — application entry point (ES module).
 * Loaded by every page. Each initializer is DOM-guarded, so a page only
 * activates the behavior for elements it actually contains.
 */

import { qs, qsa, on, copyToClipboard, prefersReducedMotion } from "./core/helpers.js";
import { Modal, setCurrentYear, toast } from "./core/app.js";
import { initNavbar, initScrollProgress } from "./modules/navbar.js";
import { initDarkMode } from "./modules/darkmode.js";
import { initScrollAnimations, initLazyLoad } from "./modules/animations.js";
import { initCounters } from "./modules/counter.js";
import { initSearch } from "./modules/search.js";
import { initTestimonials } from "./modules/testimonials.js";
import { initNewsletter } from "./modules/newsletter.js";
import { initBackToTop, initSmoothAnchors } from "./modules/scrolltop.js";
import {
  initHomePublications,
  initPublicationsPage,
  initPublicationDetails,
} from "./modules/publications.js";
import { Slider } from "./modules/slider.js";

/* ------------------------------------------------------------ FAQ accordion */
function initAccordions() {
  qsa(".accordion__item").forEach((item) => {
    const trigger = qs(".accordion__trigger", item);
    const panel = qs(".accordion__panel", item);
    if (!trigger || !panel) return;

    trigger.setAttribute("aria-expanded", item.classList.contains("is-open") ? "true" : "false");
    if (item.classList.contains("is-open")) panel.style.maxHeight = panel.scrollHeight + "px";

    on(trigger, "click", () => {
      const isOpen = item.classList.contains("is-open");
      const group = item.closest("[data-accordion-single]");
      if (group) {
        qsa(".accordion__item.is-open", group).forEach((other) => {
          if (other !== item) {
            other.classList.remove("is-open");
            qs(".accordion__trigger", other)?.setAttribute("aria-expanded", "false");
            const p = qs(".accordion__panel", other);
            if (p) p.style.maxHeight = null;
          }
        });
      }
      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = !isOpen ? panel.scrollHeight + "px" : null;
    });
  });
}

/* ----------------------------------------------------------- Password toggle */
function initPasswordToggles() {
  qsa(".password-toggle").forEach((btn) => {
    on(btn, "click", () => {
      const target = btn.getAttribute("data-target");
      const input = (target && qs(`#${target}`)) || qs("input", btn.closest(".input-affix"));
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.classList.toggle("is-visible", show);
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });
}

/* ----------------------------------------------------- Copy-to-clipboard btns */
function initCopyButtons() {
  qsa("[data-copy]").forEach((btn) => {
    on(btn, "click", async () => {
      const sel = btn.getAttribute("data-copy");
      const source = sel ? qs(sel) : null;
      const text = source ? source.textContent.trim() : btn.getAttribute("data-copy-text") || "";
      const ok = await copyToClipboard(text);
      toast({
        type: ok ? "success" : "error",
        message: ok ? "Copied to clipboard." : "Could not copy — please copy manually.",
      });
    });
  });
}

/* ----------------------------------------------- Author-guidelines checklist */
function initChecklist() {
  const list = qs("[data-checklist]");
  if (!list) return;
  const items = qsa("input[type='checkbox']", list);
  const fill = qs("[data-checklist-fill]");
  const label = qs("[data-checklist-label]");

  const update = () => {
    const done = items.filter((i) => i.checked).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    if (fill) fill.style.width = pct + "%";
    if (label) label.textContent = `${done} of ${items.length} completed (${pct}%)`;
    items.forEach((i) => i.closest("li")?.classList.toggle("is-checked", i.checked));
  };
  items.forEach((i) => on(i, "change", update));
  update();
}

/* ------------------------------------------- Sticky doc-nav scroll spy */
function initDocNav() {
  const nav = qs("[data-doc-nav]");
  if (!nav || !("IntersectionObserver" in window)) return;
  const links = qsa("a", nav);
  const sections = links
    .map((l) => qs(l.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = "#" + entry.target.id;
          links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
        }
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  sections.forEach((s) => observer.observe(s));
}

/* ------------------------------------------- Mobile filter panel toggle */
function initFilterToggle() {
  const btn = qs("[data-filter-toggle]");
  const sidebar = qs("[data-filter-sidebar]");
  if (!btn || !sidebar) return;
  on(btn, "click", () => sidebar.classList.toggle("is-collapsed"));
  if (window.innerWidth <= 991) sidebar.classList.add("is-collapsed");
}

/* ----------------------------------- Prefill publications search from URL */
function prefillSearchFromURL() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q");
  if (!q) return;
  const input = qs("[data-pub-search]");
  if (input) input.value = q;
}

/* --------------------------------------------- Generic per-page sliders */
function initGenericSliders() {
  qsa("[data-slider='generic']").forEach((el) => {
    new Slider(el, { loop: false, breakpoints: { sm: 1, md: 2, lg: 3, xl: 3 } });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Global
  initDarkMode();
  initNavbar();
  initScrollProgress();
  initBackToTop();
  initSmoothAnchors();
  Modal.init();
  setCurrentYear();

  // Content behaviors (all DOM-guarded)
  initScrollAnimations();
  initLazyLoad();
  initCounters();
  initSearch();
  initTestimonials();
  initNewsletter();
  initAccordions();
  initPasswordToggles();
  initCopyButtons();
  initChecklist();
  initDocNav();
  initFilterToggle();
  initGenericSliders();

  // Publications
  prefillSearchFromURL();
  initHomePublications();
  const pubSliderEl = qs("[data-slider='publications']");
  if (pubSliderEl) {
    new Slider(pubSliderEl, { loop: false, breakpoints: { sm: 1, md: 2, lg: 3, xl: 3 } });
  }
  initPublicationsPage();
  initPublicationDetails();

  document.body.classList.add("is-ready");
  void prefersReducedMotion;
});
