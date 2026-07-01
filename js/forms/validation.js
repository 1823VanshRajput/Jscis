/**
 * validation.js — shared, reusable form-validation utilities.
 * Rule-based, framework-free. Each field wires to a .form-group wrapper with a
 * .form-error element for messages.
 */

import { qs, on, isEmail } from "../core/helpers.js";

export const rules = {
  required: (v) => (v.trim() ? "" : "This field is required."),
  email: (v) => (isEmail(v) ? "" : "Enter a valid email address."),
  min: (n) => (v) => (v.trim().length >= n ? "" : `Must be at least ${n} characters.`),
  max: (n) => (v) => (v.trim().length <= n ? "" : `Must be ${n} characters or fewer.`),
  match: (getOther, label = "Fields") => (v) =>
    v === getOther() ? "" : `${label} do not match.`,
  pattern: (re, msg) => (v) => (re.test(v) ? "" : msg),
};

/** Validate a single field against a list of rule fns. Returns true if valid. */
export function validateField(input, fieldRules = []) {
  const group = input.closest(".form-group") || input.parentElement;
  const errorEl = group ? qs(".form-error", group) : null;
  let message = "";

  for (const rule of fieldRules) {
    message = rule(input.value);
    if (message) break;
  }

  if (group) {
    group.classList.toggle("is-invalid", Boolean(message));
    group.classList.toggle("is-valid", !message && input.value.trim() !== "");
  }
  if (errorEl) errorEl.textContent = message;
  return !message;
}

/**
 * Wire up a form with a schema { fieldName: ruleFn[] }.
 * Validates on blur/input and on submit. Calls onValid(data) when all pass.
 */
export function createValidator(form, schema, onValid) {
  const fields = Object.keys(schema)
    .map((name) => ({ name, input: qs(`[name="${name}"]`, form), fieldRules: schema[name] }))
    .filter((f) => f.input);

  fields.forEach(({ input, fieldRules }) => {
    on(input, "blur", () => validateField(input, fieldRules));
    on(input, "input", () => {
      const group = input.closest(".form-group");
      if (group?.classList.contains("is-invalid")) validateField(input, fieldRules);
    });
  });

  on(form, "submit", (e) => {
    e.preventDefault();
    let valid = true;
    fields.forEach(({ input, fieldRules }) => {
      if (!validateField(input, fieldRules)) valid = false;
    });
    if (!valid) {
      const firstInvalid = qs(".form-group.is-invalid [name], .form-group.is-invalid input", form);
      firstInvalid?.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    onValid(data, form);
  });

  return { fields };
}
