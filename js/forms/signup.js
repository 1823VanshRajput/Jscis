/**
 * signup.js — signup form: validation, password strength meter,
 * confirm-password matching. (Password toggles handled by main.js.)
 */

import { qs, qsa, on } from "../core/helpers.js";
import { toast } from "../core/app.js";
import { rules, createValidator, validateField } from "./validation.js";

const STRENGTH = ["Very weak", "Weak", "Fair", "Good", "Strong"];

function scorePassword(pw) {
  let score = 0;
  const checks = {
    length: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    number: /\d/.test(pw),
    symbol: /[^A-Za-z0-9]/.test(pw),
  };
  if (checks.length) score++;
  if (checks.upper) score++;
  if (checks.number) score++;
  if (checks.symbol) score++;
  if (pw.length >= 12 && score >= 3) score = 4;
  return { score, checks };
}

function initStrengthMeter() {
  const input = qs("#signup-password");
  const meter = qs("[data-password-meter]");
  if (!input || !meter) return;

  const bars = qsa(".password-meter__bar", meter);
  const label = qs(".password-meter__label", meter);
  const ruleItems = qsa("[data-rule]");

  on(input, "input", () => {
    const { score, checks } = scorePassword(input.value);
    const classes = ["", "is-weak", "is-fair", "is-good", "is-strong"];
    const filled = Math.max(score, input.value ? 1 : 0);

    bars.forEach((bar, i) => {
      bar.className = "password-meter__bar";
      if (i < filled && input.value) bar.classList.add(classes[Math.min(score, 4)] || "is-weak");
    });

    if (label) label.textContent = input.value ? `Strength: ${STRENGTH[score]}` : "Use 8+ chars with a mix of letters, numbers & symbols";

    ruleItems.forEach((li) => {
      const key = li.getAttribute("data-rule");
      li.classList.toggle("is-met", Boolean(checks[key]));
    });
  });
}

function init() {
  initStrengthMeter();

  const form = qs("#signup-form");
  if (!form) return;

  const pw = () => qs("#signup-password", form)?.value || "";
  const strongEnough = rules.pattern(
    /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/,
    "Include upper, lower, a number and a symbol (8+ chars)."
  );

  createValidator(
    form,
    {
      fullname: [rules.required, rules.min(3)],
      email: [rules.required, rules.email],
      affiliation: [rules.required],
      password: [rules.required, rules.min(8), strongEnough],
      confirm: [rules.required, rules.match(pw, "Passwords")],
      terms: [(v) => (v ? "" : "You must accept the terms to continue.")],
    },
    (data, formEl) => {
      const btn = qs('button[type="submit"]', formEl);
      btn?.classList.add("is-loading");
      setTimeout(() => {
        btn?.classList.remove("is-loading");
        toast({
          type: "success",
          title: "Account created!",
          message: "Welcome to JSCIS. Please check your inbox to verify your email.",
        });
        formEl.reset();
        qsa(".form-group.is-valid", formEl).forEach((g) => g.classList.remove("is-valid"));
        qsa(".password-meter__bar", formEl).forEach((b) => (b.className = "password-meter__bar"));
      }, 1300);
    }
  );

  // Re-validate confirm when password changes
  const confirm = qs('[name="confirm"]', form);
  on(qs("#signup-password", form), "input", () => {
    if (confirm?.value) validateField(confirm, [rules.required, rules.match(pw, "Passwords")]);
  });
}

document.addEventListener("DOMContentLoaded", init);
