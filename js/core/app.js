/**
 * app.js — application-wide services: toasts and modals.
 * Exposes a small API consumed by modules and form handlers.
 */

import { CONFIG } from "./config.js";
import { qs, qsa, fromHTML, on } from "./helpers.js";

const ICONS = {
  success:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  error:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  warning:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  info:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
};

const CLOSE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

function ensureToastContainer() {
  let container = qs(".toast-container");
  if (!container) {
    container = fromHTML(
      '<div class="toast-container" role="region" aria-live="polite" aria-label="Notifications"></div>'
    );
    document.body.appendChild(container);
  }
  return container;
}

/**
 * Show a toast notification.
 * @param {{title?:string,message:string,type?:'success'|'error'|'warning'|'info',duration?:number}} opts
 */
export function toast({ title, message, type = "info", duration = CONFIG.toastDuration } = {}) {
  const container = ensureToastContainer();
  const el = fromHTML(`
    <div class="toast toast--${type}" role="alert">
      <span class="toast__icon">${ICONS[type] || ICONS.info}</span>
      <div class="toast__body">
        ${title ? `<p class="toast__title">${title}</p>` : ""}
        <p class="toast__msg">${message}</p>
      </div>
      <button class="toast__close" aria-label="Dismiss notification">${CLOSE_ICON}</button>
    </div>
  `);

  const remove = () => {
    el.classList.add("is-hiding");
    setTimeout(() => el.remove(), 260);
  };

  on(qs(".toast__close", el), "click", remove);
  container.appendChild(el);
  if (duration > 0) setTimeout(remove, duration);
  return remove;
}

/**
 * Modal controller. Wires up any [data-modal-target] / [data-modal-close]
 * triggers and returns open/close helpers.
 */
export const Modal = {
  open(modal) {
    if (typeof modal === "string") modal = qs(modal);
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const focusable = qs("[autofocus], button, a, input, textarea", modal);
    if (focusable) focusable.focus();
  },
  close(modal) {
    if (typeof modal === "string") modal = qs(modal);
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  },
  init() {
    qsa("[data-modal-target]").forEach((trigger) => {
      on(trigger, "click", () => Modal.open(trigger.getAttribute("data-modal-target")));
    });
    qsa(".modal").forEach((modal) => {
      on(modal, "click", (e) => {
        if (e.target === modal || e.target.closest("[data-modal-close]")) {
          Modal.close(modal);
        }
      });
    });
    on(document, "keydown", (e) => {
      if (e.key === "Escape") {
        const open = qs(".modal.is-open");
        if (open) Modal.close(open);
      }
    });
  },
};

/** Set the current year in any [data-current-year] element. */
export function setCurrentYear() {
  qsa("[data-current-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}
