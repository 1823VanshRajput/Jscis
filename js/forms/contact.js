/**
 * contact.js — contact form validation & submission feedback.
 */

import { qs, qsa } from "../core/helpers.js";
import { toast } from "../core/app.js";
import { rules, createValidator } from "./validation.js";

function init() {
  const form = qs("#contact-form");
  if (!form) return;

  createValidator(
    form,
    {
      name: [rules.required, rules.min(2)],
      email: [rules.required, rules.email],
      subject: [rules.required, rules.min(4)],
      message: [rules.required, rules.min(20)],
    },
    (data, formEl) => {
      const btn = qs('button[type="submit"]', formEl);
      btn?.classList.add("is-loading");
      setTimeout(() => {
        btn?.classList.remove("is-loading");
        toast({
          type: "success",
          title: "Message sent!",
          message: "Thank you for reaching out — our editorial office will reply within 2 business days.",
        });
        formEl.reset();
        qsa(".form-group.is-valid", formEl).forEach((g) => g.classList.remove("is-valid"));
      }, 1200);
    }
  );
}

document.addEventListener("DOMContentLoaded", init);
