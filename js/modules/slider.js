/**
 * slider.js — generic, reusable carousel controller used by testimonials
 * and the publication slider. Supports prev/next, dots, autoplay,
 * responsive slides-per-view and swipe.
 */

import { qs, qsa, on } from "../core/helpers.js";

export class Slider {
  constructor(root, options = {}) {
    this.root = typeof root === "string" ? qs(root) : root;
    if (!this.root) return;

    this.track = qs("[data-slider-track]", this.root);
    this.slides = qsa("[data-slider-slide]", this.track);
    this.prevBtn = qs("[data-slider-prev]", this.root);
    this.nextBtn = qs("[data-slider-next]", this.root);
    this.dotsWrap = qs("[data-slider-dots]", this.root);

    this.options = { autoplay: false, interval: 5500, loop: true, ...options };
    this.index = 0;
    this.timer = null;

    if (!this.track || !this.slides.length) return;

    this._bind();
    this._buildDots();
    this.update();
    if (this.options.autoplay) this.play();
  }

  perView() {
    const width = window.innerWidth;
    const bp = this.options.breakpoints;
    if (bp) {
      if (width >= 1100) return bp.xl || bp.lg || 1;
      if (width >= 768) return bp.md || 1;
      return bp.sm || 1;
    }
    return 1;
  }

  maxIndex() {
    return Math.max(0, this.slides.length - this.perView());
  }

  _bind() {
    on(this.prevBtn, "click", () => this.prev());
    on(this.nextBtn, "click", () => this.next());
    on(window, "resize", () => this.update());

    // Pause autoplay on hover/focus
    on(this.root, "mouseenter", () => this.pause());
    on(this.root, "mouseleave", () => { if (this.options.autoplay) this.play(); });

    // Swipe
    let startX = 0;
    let dragging = false;
    on(this.track, "pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
    });
    on(window, "pointerup", (e) => {
      if (!dragging) return;
      dragging = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 45) (dx < 0 ? this.next() : this.prev());
    });
  }

  _buildDots() {
    if (!this.dotsWrap) return;
    this.dotsWrap.innerHTML = "";
    const pages = this.maxIndex() + 1;
    for (let i = 0; i < pages; i++) {
      const dot = document.createElement("button");
      dot.className = "slider-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      on(dot, "click", () => this.goTo(i));
      this.dotsWrap.appendChild(dot);
    }
  }

  goTo(i) {
    const max = this.maxIndex();
    if (i < 0) i = this.options.loop ? max : 0;
    if (i > max) i = this.options.loop ? 0 : max;
    this.index = i;
    this.update();
  }

  next() { this.goTo(this.index + 1); }
  prev() { this.goTo(this.index - 1); }

  update() {
    const max = this.maxIndex();
    if (this.index > max) this.index = max;
    if (this.index < 0) this.index = 0;
    // Move the track by one slide-width (as a % of the container) per index.
    const offset = this.index * (100 / this.perView());
    this.track.style.transform = `translateX(-${offset}%)`;

    if (this.dotsWrap) {
      this._buildDotsCountSync();
      qsa(".slider-dot", this.dotsWrap).forEach((dot, i) =>
        dot.classList.toggle("is-active", i === this.index)
      );
    }
    if (!this.options.loop) {
      if (this.prevBtn) this.prevBtn.disabled = this.index === 0;
      if (this.nextBtn) this.nextBtn.disabled = this.index === max;
    }
  }

  _buildDotsCountSync() {
    const desired = this.maxIndex() + 1;
    if (qsa(".slider-dot", this.dotsWrap).length !== desired) this._buildDots();
  }

  play() {
    this.pause();
    this.timer = setInterval(() => this.next(), this.options.interval);
  }

  pause() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }
}

export function initSliders() {
  const testimonial = qs("[data-slider='testimonials']");
  if (testimonial) {
    new Slider(testimonial, {
      autoplay: true,
      loop: true,
      breakpoints: { sm: 1, md: 2, lg: 3, xl: 3 },
    });
  }
  const pubSlider = qs("[data-slider='publications']");
  if (pubSlider) {
    new Slider(pubSlider, {
      autoplay: false,
      loop: false,
      breakpoints: { sm: 1, md: 2, lg: 3, xl: 3 },
    });
  }
}
