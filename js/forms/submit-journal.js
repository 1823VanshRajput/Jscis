/**
 * submit-journal.js — manuscript submission form:
 * validation, drag-and-drop file upload, co-author rows, char counters.
 */

import { qs, qsa, on } from "../core/helpers.js";
import { toast } from "../core/app.js";
import { rules, createValidator, validateField } from "./validation.js";

const FILE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>';
const REMOVE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

const MAX_MB = 25;
const ACCEPTED = [".pdf", ".doc", ".docx", ".tex", ".zip"];
let selectedFiles = [];

function humanSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

function renderFileList(listEl) {
  listEl.innerHTML = selectedFiles
    .map(
      (f, i) => `
      <li class="file-list__item">
        <span aria-hidden="true">${FILE_ICON}</span>
        <span>${f.name}</span>
        <span style="color:var(--color-text-muted)">${humanSize(f.size)}</span>
        <button type="button" class="file-list__remove" data-remove="${i}" aria-label="Remove ${f.name}">${REMOVE_ICON}</button>
      </li>`
    )
    .join("");
}

function initUpload() {
  const dropzone = qs("[data-dropzone]");
  const fileInput = qs("#manuscript-file");
  const listEl = qs("[data-file-list]");
  if (!dropzone || !fileInput || !listEl) return;

  const addFiles = (files) => {
    Array.from(files).forEach((file) => {
      const ext = "." + file.name.split(".").pop().toLowerCase();
      if (!ACCEPTED.includes(ext)) {
        toast({ type: "error", title: "Unsupported file", message: `${file.name}: use PDF, DOC, DOCX, TeX or ZIP.` });
        return;
      }
      if (file.size > MAX_MB * 1048576) {
        toast({ type: "error", title: "File too large", message: `${file.name} exceeds the ${MAX_MB}MB limit.` });
        return;
      }
      selectedFiles.push(file);
    });
    renderFileList(listEl);
  };

  on(dropzone, "click", () => fileInput.click());
  on(dropzone, "keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });
  on(fileInput, "change", () => addFiles(fileInput.files));

  ["dragenter", "dragover"].forEach((evt) =>
    on(dropzone, evt, (e) => {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    })
  );
  ["dragleave", "drop"].forEach((evt) =>
    on(dropzone, evt, (e) => {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
    })
  );
  on(dropzone, "drop", (e) => addFiles(e.dataTransfer.files));

  on(listEl, "click", (e) => {
    const btn = e.target.closest("[data-remove]");
    if (!btn) return;
    selectedFiles.splice(parseInt(btn.getAttribute("data-remove"), 10), 1);
    renderFileList(listEl);
  });
}

function initCoAuthors() {
  const wrap = qs("[data-coauthors]");
  const addBtn = qs("[data-add-coauthor]");
  if (!wrap || !addBtn) return;

  const template = qs(".coauthor-row", wrap);
  on(addBtn, "click", () => {
    const clone = template.cloneNode(true);
    qsa("input", clone).forEach((i) => (i.value = ""));
    const removeBtn = qs("[data-remove-coauthor]", clone);
    if (removeBtn) removeBtn.style.visibility = "visible";
    wrap.appendChild(clone);
  });

  on(wrap, "click", (e) => {
    const btn = e.target.closest("[data-remove-coauthor]");
    if (!btn) return;
    const rows = qsa(".coauthor-row", wrap);
    if (rows.length > 1) btn.closest(".coauthor-row").remove();
  });
}

function initCharCounters() {
  qsa("[data-char-counter]").forEach((textarea) => {
    const max = parseInt(textarea.getAttribute("maxlength") || textarea.getAttribute("data-max") || "0", 10);
    const counter = qs(`[data-counter-for="${textarea.id}"]`);
    if (!counter) return;
    const update = () => {
      const len = textarea.value.length;
      counter.textContent = max ? `${len} / ${max}` : `${len} characters`;
      counter.classList.toggle("is-over", max && len > max);
    };
    on(textarea, "input", update);
    update();
  });
}

function init() {
  initUpload();
  initCoAuthors();
  initCharCounters();

  const form = qs("#submit-form");
  if (!form) return;

  createValidator(
    form,
    {
      authorName: [rules.required, rules.min(3)],
      authorEmail: [rules.required, rules.email],
      affiliation: [rules.required],
      title: [rules.required, rules.min(10)],
      category: [rules.required],
      abstract: [rules.required, rules.min(100), rules.max(2500)],
      keywords: [rules.required],
      declaration: [(v) => (v ? "" : "You must confirm the originality declaration.")],
    },
    (data, formEl) => {
      if (!selectedFiles.length) {
        toast({ type: "error", title: "Manuscript required", message: "Please upload your manuscript file before submitting." });
        qs("[data-dropzone]")?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      const btn = qs('button[type="submit"]', formEl);
      btn?.classList.add("is-loading");
      setTimeout(() => {
        btn?.classList.remove("is-loading");
        toast({
          type: "success",
          title: "Submission received!",
          message: "Your manuscript ID is JSCIS-" + Date.now().toString().slice(-6) + ". A confirmation email is on its way.",
          duration: 6000,
        });
        formEl.reset();
        selectedFiles = [];
        const listEl = qs("[data-file-list]");
        if (listEl) listEl.innerHTML = "";
        qsa(".form-group.is-valid", formEl).forEach((g) => g.classList.remove("is-valid"));
        initCharCounters();
      }, 1600);
    }
  );

  // Keep keywords hint reactive
  const kw = qs('[name="keywords"]', form);
  on(kw, "input", () => {
    const group = kw.closest(".form-group");
    if (group?.classList.contains("is-invalid")) validateField(kw, [rules.required]);
  });
}

document.addEventListener("DOMContentLoaded", init);
