/**
 * publications.js — rendering + filtering/sorting/pagination for the
 * publication dataset. Powers:
 *   - Home "Latest Publications" slider
 *   - Publications listing page (filters, sort, search, pagination)
 *   - Publication details "Related" section
 */

import { PUBLICATIONS } from "../core/config.js";
import { qs, qsa, on, escapeHTML, formatCompact, debounce } from "../core/helpers.js";

const I = {
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41 13.42 20.6a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
};

const gradientFor = (cat) => {
  const map = {
    "Computer Science": "linear-gradient(135deg,#0f4c81,#1b6ca8)",
    Engineering: "linear-gradient(135deg,#134e6f,#1b8a9a)",
    "Life Sciences": "linear-gradient(135deg,#155e4b,#28a745)",
    Interdisciplinary: "linear-gradient(135deg,#4a3d8f,#1b6ca8)",
  };
  return map[cat] || "linear-gradient(135deg,#0f4c81,#1b6ca8)";
};

export function pubCardHTML(p) {
  const isOA = p.access === "Open Access";
  return `
  <article class="pub-card" data-animate="fade-up">
    <div class="pub-card__media" style="background:${gradientFor(p.category)}">
      <span class="pub-card__tag">${escapeHTML(p.category)}</span>
      ${isOA ? `<span class="pub-card__access">${I.unlock}Open Access</span>` : ""}
    </div>
    <div class="pub-card__body">
      <div class="pub-card__meta">
        <span>${I.cal}${p.year}</span>
        <span>${I.tag}Vol ${p.volume}, Issue ${p.issue}</span>
      </div>
      <h3 class="pub-card__title"><a href="publication-details.html?id=${encodeURIComponent(p.id)}">${escapeHTML(p.title)}</a></h3>
      <p class="pub-card__authors">${escapeHTML(p.authors)}</p>
      <p class="pub-card__excerpt">${escapeHTML(p.excerpt)}</p>
      <div class="pub-card__footer">
        <div class="pub-card__stats">
          <span>${I.quote}${formatCompact(p.citations)}</span>
          <span>${I.down}${formatCompact(p.downloads)}</span>
        </div>
        <a class="card__link" href="publication-details.html?id=${encodeURIComponent(p.id)}">Read ${I.arrow}</a>
      </div>
    </div>
  </article>`;
}

function pubRowHTML(p) {
  const isOA = p.access === "Open Access";
  return `
  <article class="pub-row" data-animate="fade-up">
    <div class="pub-row__thumb" style="background:${gradientFor(p.category)}"></div>
    <div>
      <div class="pub-row__badges">
        <span class="badge">${escapeHTML(p.category)}</span>
        <span class="badge badge--accent">${escapeHTML(p.type)}</span>
        ${isOA ? `<span class="badge badge--success">${I.unlock}Open Access</span>` : ""}
      </div>
      <h3 class="pub-card__title"><a href="publication-details.html?id=${encodeURIComponent(p.id)}">${escapeHTML(p.title)}</a></h3>
      <p class="pub-card__authors">${escapeHTML(p.authors)}</p>
      <p class="pub-card__excerpt">${escapeHTML(p.excerpt)}</p>
      <div class="pub-card__meta mt-4">
        <span>${I.cal}${p.year}</span>
        <span>${I.tag}Vol ${p.volume}, Issue ${p.issue}</span>
        <span>${I.quote}${formatCompact(p.citations)} citations</span>
        <span>${I.down}${formatCompact(p.downloads)} downloads</span>
      </div>
    </div>
  </article>`;
}

/* ------------------------------------------------------------------ Home */
export function initHomePublications() {
  const track = qs("[data-latest-publications]");
  if (!track) return;
  const latest = [...PUBLICATIONS]
    .sort((a, b) => b.year - a.year || b.citations - a.citations)
    .slice(0, 6);
  track.innerHTML = latest
    .map((p) => `<div class="pub-slider__slide" data-slider-slide>${pubCardHTML(p)}</div>`)
    .join("");
}

/* ------------------------------------------------ Publications listing page */
export function initPublicationsPage() {
  const listEl = qs("[data-pub-list]");
  if (!listEl) return;

  const state = {
    query: "",
    categories: new Set(),
    types: new Set(),
    access: new Set(),
    sort: "recent",
    page: 1,
    perPage: 4,
  };

  const searchInput = qs("[data-pub-search]");
  const sortSelect = qs("[data-pub-sort]");
  const countEl = qs("[data-pub-count]");
  const pagerEl = qs("[data-pub-pagination]");

  const readFilters = () => {
    state.categories = new Set(
      qsa('[data-filter="category"]:checked').map((c) => c.value)
    );
    state.types = new Set(qsa('[data-filter="type"]:checked').map((c) => c.value));
    state.access = new Set(qsa('[data-filter="access"]:checked').map((c) => c.value));
  };

  const getFiltered = () => {
    let result = PUBLICATIONS.filter((p) => {
      if (state.categories.size && !state.categories.has(p.category)) return false;
      if (state.types.size && !state.types.has(p.type)) return false;
      if (state.access.size && !state.access.has(p.access)) return false;
      if (state.query) {
        const hay = `${p.title} ${p.authors} ${p.keywords.join(" ")} ${p.category}`.toLowerCase();
        if (!hay.includes(state.query.toLowerCase())) return false;
      }
      return true;
    });

    switch (state.sort) {
      case "cited":
        result.sort((a, b) => b.citations - a.citations);
        break;
      case "downloads":
        result.sort((a, b) => b.downloads - a.downloads);
        break;
      case "title":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        result.sort((a, b) => b.year - a.year || b.citations - a.citations);
    }
    return result;
  };

  const renderPager = (total) => {
    if (!pagerEl) return;
    const pages = Math.ceil(total / state.perPage) || 1;
    if (pages <= 1) {
      pagerEl.innerHTML = "";
      return;
    }
    let html = `<button class="pagination__item" ${state.page === 1 ? "disabled" : ""} data-page="${state.page - 1}" aria-label="Previous page">&larr;</button>`;
    for (let i = 1; i <= pages; i++) {
      html += `<button class="pagination__item ${i === state.page ? "is-active" : ""}" data-page="${i}">${i}</button>`;
    }
    html += `<button class="pagination__item" ${state.page === pages ? "disabled" : ""} data-page="${state.page + 1}" aria-label="Next page">&rarr;</button>`;
    pagerEl.innerHTML = html;
  };

  const render = () => {
    const filtered = getFiltered();
    const total = filtered.length;
    const start = (state.page - 1) * state.perPage;
    const pageItems = filtered.slice(start, start + state.perPage);

    if (countEl) {
      countEl.innerHTML = `<strong>${total}</strong> publication${total === 1 ? "" : "s"} found`;
    }

    if (!pageItems.length) {
      listEl.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <h3>No publications match your filters</h3>
          <p>Try adjusting your search terms or clearing some filters.</p>
        </div>`;
    } else {
      listEl.innerHTML = pageItems.map(pubRowHTML).join("");
      qsa("[data-animate]", listEl).forEach((el) => el.classList.add("is-visible"));
    }
    renderPager(total);
  };

  // Events
  on(searchInput, "input", debounce((e) => {
    state.query = e.target.value;
    state.page = 1;
    render();
  }, 220));

  qsa("[data-filter]").forEach((cb) =>
    on(cb, "change", () => {
      readFilters();
      state.page = 1;
      render();
    })
  );

  on(sortSelect, "change", (e) => {
    state.sort = e.target.value;
    render();
  });

  on(pagerEl, "click", (e) => {
    const btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled) return;
    state.page = parseInt(btn.getAttribute("data-page"), 10);
    render();
    listEl.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const clearBtn = qs("[data-pub-clear]");
  on(clearBtn, "click", () => {
    qsa("[data-filter]").forEach((cb) => (cb.checked = false));
    if (searchInput) searchInput.value = "";
    state.query = "";
    readFilters();
    state.page = 1;
    render();
  });

  // Category chips (quick filters)
  qsa("[data-cat-chip]").forEach((chip) =>
    on(chip, "click", () => {
      const cat = chip.getAttribute("data-cat-chip");
      qsa("[data-cat-chip]").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      qsa('[data-filter="category"]').forEach((cb) => {
        cb.checked = cat === "all" ? false : cb.value === cat;
      });
      readFilters();
      state.page = 1;
      render();
    })
  );

  render();
}

/* --------------------------------------------------- Publication details */
export function initPublicationDetails() {
  const root = qs("[data-pub-detail]");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const pub = PUBLICATIONS.find((p) => p.id === id) || PUBLICATIONS[0];

  // Populate detail fields
  const set = (sel, value) => {
    const el = qs(sel, root);
    if (el) el.textContent = value;
  };
  set("[data-field='title']", pub.title);
  set("[data-field='authors']", pub.authors);
  set("[data-field='category']", pub.category);
  set("[data-field='type']", pub.type);
  set("[data-field='year']", pub.year);
  set("[data-field='volume']", `Vol ${pub.volume}, Issue ${pub.issue}`);
  set("[data-field='excerpt']", pub.excerpt);
  set("[data-field='citations']", formatCompact(pub.citations));
  set("[data-field='downloads']", formatCompact(pub.downloads));
  set("[data-field='views']", formatCompact(pub.views));

  const doiEl = qs("[data-field='doi']", root);
  if (doiEl) {
    doiEl.textContent = pub.doi;
    doiEl.href = `https://doi.org/${pub.doi}`;
  }
  document.title = `${pub.title} — JSCIS`;

  const kw = qs("[data-field='keywords']", root);
  if (kw) kw.innerHTML = pub.keywords.map((k) => `<span class="chip">${escapeHTML(k)}</span>`).join("");

  const citeEl = qs("[data-field='citation']", root);
  if (citeEl) {
    citeEl.textContent =
      `${pub.authors} (${pub.year}). ${pub.title}. Journal of Science, Computing & Interdisciplinary Studies, ${pub.volume}(${pub.issue}). https://doi.org/${pub.doi}`;
  }

  // Related publications (same category, excluding current)
  const relatedWrap = qs("[data-related]", root) || qs("[data-related]");
  if (relatedWrap) {
    const related = PUBLICATIONS.filter(
      (p) => p.category === pub.category && p.id !== pub.id
    ).slice(0, 3);
    const pool = related.length ? related : PUBLICATIONS.filter((p) => p.id !== pub.id).slice(0, 3);
    relatedWrap.innerHTML = pool.map(pubCardHTML).join("");
    qsa("[data-animate]", relatedWrap).forEach((el) => el.classList.add("is-visible"));
  }
}
