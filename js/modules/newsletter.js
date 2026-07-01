/**
 * newsletter.js — newsletter subscription forms (footer & home).
 * Client-side only: validates and stores intent locally, ready for a real
 * POST to CONFIG.api.subscribe later.
 */

import { CONFIG } from "../core/config.js";
import { qsa, qs, on, isEmail, storage } from "../core/helpers.js";
import { toast } from "../core/app.js";

export function initNewsletter() {
  const forms = qsa("[data-newsletter]");
  if (!forms.length) return;

  forms.forEach((form) => {
    on(form, "submit", (e) => {
      e.preventDefault();
      const input = qs('input[type="email"]', form);
      const value = input?.value.trim() || "";

      if (!isEmail(value)) {
        input?.focus();
        toast({
          type: "error",
          title: "Invalid email",
          message: "Please enter a valid email address to subscribe.",
        });
        return;
      }

      const list = storage.get(CONFIG.storageKeys.newsletter, []);
      if (!list.includes(value)) {
        list.push(value);
        storage.set(CONFIG.storageKeys.newsletter, list);
      }

      form.reset();
      toast({
        type: "success",
        title: "Subscribed!",
        message: "You're on the JSCIS list — expect our next issue alert soon.",
      });
    });
  });
}
