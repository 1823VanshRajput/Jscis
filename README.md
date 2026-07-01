# JSCIS — Journal of Science, Computing & Interdisciplinary Studies

A complete, production-ready **frontend system** for an academic research journal,
built with semantic **HTML5**, modular **CSS3** and vanilla **ES6 JavaScript** —
no frameworks, no build step required to run.

The site is designed to feel modern, trustworthy, academic and premium, taking
UX cues from Springer, Elsevier, IEEE, MDPI and Taylor & Francis.

## Pages (16)

| Page | File |
| --- | --- |
| Home | `index.html` |
| Editorial Board | `editorial.html` |
| Publications (search/filter) | `publications.html` |
| Publication Details | `publication-details.html` |
| Submit Manuscript | `submit-journal.html` |
| Author Guidelines | `author-guidelines.html` |
| Vision & Mission | `vision.html` |
| Aims & Scope | `scope.html` |
| Call for Papers | `call-for-papers.html` |
| Contact | `contact.html` |
| Log In | `login.html` |
| Sign Up | `signup.html` |
| FAQ | `faq.html` |
| Privacy Policy | `privacy-policy.html` |
| Publication Ethics | `publication-ethics.html` |
| Peer Review Policy | `peer-review-policy.html` |

## Architecture

```
css/
  base/       reset, variables (design tokens + dark mode), typography, animations
  layout/     navbar, footer, grid, sidebar
  components/ buttons, cards, forms, tables, modals, timeline, testimonials,
              publication-card, search, alerts
  pages/      home, editorial, publications, author, submit, contact, auth, policies
  main.css    global bundle (imported by every page)

js/
  core/       config (site data + publication dataset), helpers, app (toasts/modals)
  modules/    navbar, darkmode, search, slider, counter, animations,
              newsletter, testimonials, publications, scrolltop
  forms/      login, signup, contact, submit-journal, validation (shared)
  main.js     entry point — DOM-guarded initializers for every page
```

Each HTML page imports `css/main.css` plus only the page-specific stylesheets it
needs, and loads `js/main.js` as an ES module (form pages additionally load their
form module).

## Features

Mobile menu · Dark mode (system-aware, persisted) · Scroll animations
(IntersectionObserver) · Active navbar · Smooth scrolling · Counter animation ·
Publication live search · Publication filter/sort/pagination · Testimonial slider ·
Publication slider · Form validation · Password strength meter · Scroll progress bar ·
Back-to-top button · FAQ accordion · Lazy loading images.

## Design Tokens

| Token | Value |
| --- | --- |
| Primary | `#0F4C81` |
| Secondary | `#1B6CA8` |
| Accent | `#FFD166` |
| Success | `#28A745` |
| Danger | `#DC3545` |
| Background | `#F8FAFC` |
| Text | `#1F2937` |
| Fonts | Poppins (headings), Inter (body) |

## Running Locally

No build step is required. Serve the folder with any static server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

> A static server is recommended (rather than opening files directly) because the
> JavaScript uses native ES modules, which browsers restrict over the `file://`
> protocol.

## Responsive

Optimised for 320, 480, 768, 1024, 1440 and 1920 px, mobile-first throughout.

## Notes

The frontend ships with a realistic in-memory publication dataset
(`js/core/config.js`) and simulated form submissions, ready to be wired to a real
backend API (see `CONFIG.api`).
