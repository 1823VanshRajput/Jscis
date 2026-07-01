/**
 * testimonials.js — renders testimonial slides from config and starts the
 * shared Slider carousel.
 */

import { TESTIMONIALS } from "../core/config.js";
import { qs, escapeHTML } from "../core/helpers.js";
import { Slider } from "./slider.js";

const STAR =
  '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';

function slideHTML(t) {
  const stars = STAR.repeat(t.rating || 5);
  const initials = t.name
    .split(" ")
    .slice(-2)
    .map((n) => n[0])
    .join("");
  return `
    <div class="testimonial" data-slider-slide>
      <figure class="testimonial__card">
        <div class="testimonial__quote-mark" aria-hidden="true">&ldquo;</div>
        <blockquote class="testimonial__text">${escapeHTML(t.text)}</blockquote>
        <div class="testimonial__rating" aria-label="${t.rating} out of 5 stars">${stars}</div>
        <figcaption class="testimonial__author">
          <span class="testimonial__avatar" aria-hidden="true" style="display:grid;place-items:center;font-weight:600;color:var(--color-secondary)">${escapeHTML(initials)}</span>
          <span>
            <span class="testimonial__name">${escapeHTML(t.name)}</span>
            <span class="testimonial__role">${escapeHTML(t.role)}</span>
          </span>
        </figcaption>
      </figure>
    </div>`;
}

export function initTestimonials() {
  const root = qs("[data-slider='testimonials']");
  if (!root) return;
  const track = qs("[data-slider-track]", root);
  if (track) track.innerHTML = TESTIMONIALS.map(slideHTML).join("");

  new Slider(root, {
    autoplay: true,
    loop: true,
    interval: 5500,
    breakpoints: { sm: 1, md: 2, lg: 3, xl: 3 },
  });
}
