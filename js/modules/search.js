/**
 * search.js — live search dropdown for the hero/publications search bar.
 * Filters the publication dataset and renders keyboard-navigable results.
 */

import { PUBLICATIONS } from "../core/config.js";
import { qs, qsa, on, debounce, highlight, escapeHTML } from "../core/helpers.js";

export function initSearch() {
  const roots = qsa("[data-search]");
  if (!roots.length) return;
  roots.forEach(setupSearch);
}

function setupSearch(root) {
  const input = qs("[data-search-input]", root) || qs(".search__input", root);
  const results = qs("[data-search-results]", root) || qs(".search__results", root);
  const clearBtn = qs(".search__clear", root);
  const scopeSelect = qs(".search__select", root);
  if (!input || !results) return;

  let activeIndex = -1;
  let current = [];

  const close = () => {
    results.classList.remove("is-open");
    activeIndex = -1;
  };

  const run = (query) => {
    const q = query.trim().toLowerCase();
    clearBtn?.classList.toggle("is-visible", q.length > 0);

    if (q.length < 2) {
      close();
      return;
    }

    const scope = scopeSelect?.value || "all";
    current = PUBLICATIONS.filter((p) => {
      if (scope !== "all" && p.category !== scope) return false;
      const hay = `${p.title} ${p.authors} ${p.keywords.join(" ")} ${p.category}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);

    if (!current.length) {
      results.innerHTML = `<div class="search__empty">No results for &ldquo;${escapeHTML(query)}&rdquo;</div>`;
    } else {
      results.innerHTML = current
        .map(
          (p, i) => `
        <a class="search__result" href="publication-details.html?id=${encodeURIComponent(p.id)}" data-index="${i}">
          <span class="search__result-title">${highlight(p.title, query)}</span>
          <span class="search__result-meta">${escapeHTML(p.authors)} &middot; ${p.year} &middot; ${escapeHTML(p.category)}</span>
        </a>`
        )
        .join("");
    }
    results.classList.add("is-open");
    activeIndex = -1;
  };

  on(input, "input", debounce((e) => run(e.target.value), 200));
  on(input, "focus", () => {
    if (input.value.trim().length >= 2) run(input.value);
  });

  on(scopeSelect, "change", () => run(input.value));

  on(clearBtn, "click", () => {
    input.value = "";
    input.focus();
    close();
    clearBtn.classList.remove("is-visible");
  });

  // Keyboard navigation
  on(input, "keydown", (e) => {
    const items = qsa(".search__result", results);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeIndex = Math.min(activeIndex + 1, items.length - 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeIndex = Math.max(activeIndex - 1, 0);
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && items[activeIndex]) {
        window.location.href = items[activeIndex].getAttribute("href");
      } else {
        window.location.href = "publications.html";
      }
      return;
    } else if (e.key === "Escape") {
      close();
      return;
    }
    items.forEach((it, i) => it.classList.toggle("is-active", i === activeIndex));
    if (items[activeIndex]) items[activeIndex].scrollIntoView({ block: "nearest" });
  });

  // Close on outside click
  on(document, "click", (e) => {
    if (!root.contains(e.target)) close();
  });

  // Submit -> go to publications page with query
  const form = root.tagName === "FORM" ? root : root.closest("form");
  on(form, "submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    window.location.href = q
      ? `publications.html?q=${encodeURIComponent(q)}`
      : "publications.html";
  });
}
