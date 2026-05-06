---
plan: "01-04"
phase: 1
status: complete
completed: 2026-05-05
---

## Summary

Extracted shared CSS into site.css, converted all 8 static pages to use NJK includes, and deleted the 12 old individual trip HTML files.

## What Was Built

- `site.css` — ~400-line shared stylesheet extracted from inline styles in index.html and about.html. Includes brand tokens, reset, nav, hero, sections, trips grid, footer, trip page, sidebar, and responsive breakpoints. Does NOT include per-trip hero_image or hero_em_color (those stay as inline `<style>` in trip.njk).
- `index.html` — Home page converted: head/style block replaced with `{% set title %}` + `{% include "head.html" %}`, nav+overlay replaced with `{% include "nav.html" %}`, footer replaced with `{% include "footer.html" %}`, nav script replaced with `{% include "nav-script.html" %}`. All internal .html links updated to clean URLs.
- `about.html`, `faq.html`, `contact.html`, `how-to-book.html`, `payment-info.html`, `whats-included.html`, `insurance.html` — Same transformation applied to all 7 remaining static pages.
- Deleted 12 old trip HTML files: myoko.html, niseko.html, dolomites.html, chamonix.html, furano.html, hakuba.html, ischgl.html, queenstown.html, swiss.html, vallenevado.html, verbier.html, whistler.html — `/trips/{slug}/` pages generated exclusively by trip.njk pagination.

## Verification

- `npm run build` exits 0 — 21 files written
- `dist/` contains: index.html, about/, faq/, contact/, how-to-book/, insurance/, payment-info/, whats-included/, trips/ (index + 12 subdirs), site.css
- No `.html` links in any output file — clean URLs confirmed
- nav.html + footer.html partials rendered in all pages (confirmed via grep for `nav-links` and `footer-top` in dist/)

## Self-Check: PASSED
