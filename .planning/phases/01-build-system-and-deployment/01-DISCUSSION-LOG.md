# Phase 1: Build System & Deployment - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-05-05
**Phase:** 1-build-system-and-deployment
**Areas discussed:** Trip page URLs, CSS extraction, Static page scope

---

## Trip Page URLs

| Option | Description | Selected |
|--------|-------------|----------|
| /trips/myoko-2026/ | Trip pages live under /trips/ prefix. Clean hierarchy, slug stays as just 'myoko-2026' for Stripe function. | ✓ |
| /myoko-2026/ | Flat URLs matching existing .html filenames. Zero breakage from current site. | |

**User's choice:** `/trips/{slug}/`
**Notes:** `/trips/` also serves as the dedicated listing page.

---

| Option | Description | Selected |
|--------|-------------|----------|
| /trips/ as listing page | /trips/ index shows all trips. Individual trips at /trips/{slug}/. | ✓ |
| Keep index.html as listing | Homepage lists trips, /trips/ is a redirect or alias. | |

**User's choice:** `/trips/` as dedicated listing page

---

## CSS Extraction

| Option | Description | Selected |
|--------|-------------|----------|
| Extract to site.css now | Shared CSS → single site.css, passed through 11ty. Matches SLC Eats pattern. | ✓ |
| Keep inline for now | Copy inline CSS into each NJK template as-is. Faster but duplicated. | |

**User's choice:** Extract to site.css

---

| Option | Description | Selected |
|--------|-------------|----------|
| Inline in trip.njk | Per-trip overrides as <style> block in template, data-driven from trips.yaml. | ✓ |
| Separate CSS file per trip | myoko.css, niseko.css etc. More files, clean separation. | |

**User's choice:** Per-trip overrides inline in trip.njk, driven by trips.yaml data fields.

---

## Static Page Scope

| Option | Description | Selected |
|--------|-------------|----------|
| Full NJK conversion | All 7 static pages converted with shared nav/footer includes. | ✓ |
| Minimal — pass through as HTML | Static pages stay as .html, only trip collection gets full NJK treatment. | |

**User's choice:** Full NJK conversion for all 7 static pages.

---

| Option | Description | Selected |
|--------|-------------|----------|
| Keep existing content exactly | Preserve all copy, images, structure from current LFT HTML files. | ✓ |
| Use placeholder content | Replace with SLC Eats-style placeholders during conversion. | |

**User's choice:** Preserve existing content exactly — Phase 1 is a build system migration, not content rewrite.

---

## Claude's Discretion

- `_includes` file names and structure — follow SLC Eats conventions
- Whether to use base.njk layout vs. inline includes — follow SLC Eats approach
- `trips.yaml` fields for per-trip CSS (hero_image, accent_color) — derive from existing HTML
- Which destinations to include in initial `trips.yaml` — all live + near-term trips

## Deferred Ideas

None.
