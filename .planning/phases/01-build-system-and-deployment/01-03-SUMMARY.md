---
plan: "01-03"
phase: 1
status: complete
completed: 2026-05-05
---

## Summary

Created shared _includes/ partials and the two core templates that generate the entire trip content layer.

## What Was Built

- `_includes/head.html` — shared `<head>` with meta, Google Fonts, and `/site.css` link. Title uses `{{ title }}` variable with fallback.
- `_includes/nav.html` — fixed nav with SVG logo (finalized asset, copied exactly), 8 nav links + CTA using clean URLs (`/trips/`, `/about/`, etc.). Mobile overlay included.
- `_includes/footer.html` — brand footer using `{{ global.footer_tagline }}`, `{{ global.email }}`, `{{ global.copyright }}` from global.yaml.
- `_includes/nav-script.html` — mobile burger toggle JS.
- `trip.njk` — 11ty pagination template: `data: trips`, `alias: trip`, permalink `trips/{{ trip.slug }}/index.html`. Generates one page per trips.yaml entry. Per-trip inline styles for hero_image and hero_em_color. Book Now logic gated on `trip.status`.
- `trips.html` — listing page at `/trips/` looping `{% for trip in trips %}`. Filter tabs + photo carousel JS. All card links use `/trips/{{ trip.slug }}/` clean URLs.
- Updated `.eleventy.js` to add `"njk"` to `templateFormats`.

## Verification

- `npm run build` exits 0 — 33 files written
- `ls dist/trips/` — 12 trip directories + index.html = 13 entries
- `dist/trips/myoko-2026/index.html` and `dist/trips/niseko-2027/index.html` confirmed
- No `.html` links in output — clean URLs confirmed
- `/site.css` linked in all trip pages via head.html include

## Self-Check: PASSED
