/**
 * login.js — login form: validation + remember-me.
 * (Navbar, dark mode and password toggles are initialized by main.js.)
 */

import { qs, storage } from "../core/helpers.js";
import { toast } from "../core/app.js";
import { rules, createValidator } from "./validation.js";

function init() {
  const form = qs("#login-form");
  if (!form) return;

  // Restore remembered email
  const remembered = storage.get("jscis-remember-email");
  const emailInput = qs('[name="email"]', form);
  if (remembered && emailInput) {
    emailInput.value = remembered;
    const rm = qs('[name="remember"]', form);
    if (rm) rm.checked = true;
  }

  createValidator(
    form,
    {
      email: [rules.required, rules.email],
      password: [rules.required, rules.min(8)],
    },
    (data, formEl) => {
      const btn = qs('button[type="submit"]', formEl);
      btn?.classList.add("is-loading");

      storage.set("jscis-remember-email", data.remember ? data.email : null);

      // Simulated auth request
      setTimeout(() => {
        btn?.classList.remove("is-loading");
        toast({
          type: "success",
          title: "Welcome back!",
          message: "Signed in successfully. Redirecting to your dashboard…",
        });
        formEl.reset();
        qs(".form-group.is-valid", formEl)?.classList.remove("is-valid");
      }, 1200);
    }
  );
}

document.addEventListener("DOMContentLoaded", init);
