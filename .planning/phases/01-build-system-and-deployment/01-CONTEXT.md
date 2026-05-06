# Phase 1: Build System & Deployment - Context

**Gathered:** 2026-05-05
**Status:** Ready for planning

<domain>
## Phase Boundary

Convert the 20 standalone static HTML files in `~/Desktop/live-free-tours-site` into an 11ty/Eleventy-powered site: single `trip.njk` collection template driven by `_data/trips.yaml`, shared NJK layout/includes for all pages, shared `site.css` extracted from inline styles, `package.json` build commands, `netlify.toml` config, and a committed GitHub repo (`jpkorber/livefreetours-site`) with auto-deploy to Netlify at `livefreetours.com`.

</domain>

<decisions>
## Implementation Decisions

### Trip Page URLs
- **D-01:** Trip pages live at `/trips/{slug}/` — e.g., `/trips/myoko-2026/`. The `slug` field in `trips.yaml` is used as-is by 11ty's collection permalink.
- **D-02:** `/trips/` is the dedicated trip listing page (index of all trips). Individual trip pages live under this prefix.

### CSS
- **D-03:** Extract shared CSS from inline `<style>` blocks into a single `site.css` file at the project root. Pass through via `addPassthroughCopy("site.css")` in `eleventy.config.js`. All templates link to `/site.css`. Matches SLC Eats pattern exactly.
- **D-04:** Per-trip CSS overrides (hero background image, any destination-specific color tweaks) stay as a `<style>` block inline inside `trip.njk`, populated from `trips.yaml` data fields (e.g., `hero_image`, `accent_color`).

### Static Pages
- **D-05:** All 7 non-trip static pages (about, faq, contact, how-to-book, payment-info, whats-included, insurance) get full NJK conversion in Phase 1 — shared nav/footer `_includes`, `site.css` link, same layout structure as trip pages.
- **D-06:** Preserve existing HTML content exactly during conversion. Phase 1 is a build system migration, not a content rewrite. Decap CMS (Phase 2) handles future content editing.

### Claude's Discretion
- Exact `_includes` file names and structure (e.g., `nav.html`, `footer.html`, `head.html`) — follow SLC Eats naming conventions
- Whether to use a `base.njk` layout vs. inline includes per page — follow whichever SLC Eats uses
- `trips.yaml` field for trip-specific CSS values (e.g., `hero_image`, `accent_color`) — add sensible fields derived from existing HTML per-trip styles
- How many trips to include in initial `trips.yaml` — include all currently live destinations (Myoko, Niseko) plus near-term (Dolomites); stub others as `status: closed`

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project requirements and decisions
- `.planning/REQUIREMENTS.md` — BUILD-01 through BUILD-05, HOST-01 through HOST-04, full `trips.yaml` schema with all required fields
- `.planning/PROJECT.md` — Stack decisions, SLC Eats reference path, GitHub account, domain info, constraint: copy SLC Eats exactly
- `.planning/ROADMAP.md` — Phase 1 goal and 4 success criteria

### Reference implementation (copy patterns from here)
- `~/Desktop/slceats-site/eleventy.config.js` — exact config to copy: `addDataExtension("yaml")`, `addPassthroughCopy`, `dir.output: "dist"`, `htmlTemplateEngine: "njk"`, `templateFormats: ["html"]`
- `~/Desktop/slceats-site/netlify.toml` — base template to copy and adapt (remove get-availability function section; keep build, publish, functions dir, and redirects pattern)
- `~/Desktop/slceats-site/package.json` — copy scripts exactly: `"build": "npx @11ty/eleventy"`, `"dev": "npx @11ty/eleventy --serve"`
- `~/Desktop/slceats-site/_includes/` — nav, footer includes as structural reference

### Existing LFT site (source content)
- `~/Desktop/live-free-tours-site/` — 20 source HTML files to convert; preserve their content exactly

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `~/Desktop/live-free-tours-site/index.html` — nav structure, brand colors, font families (Inter Tight, Oswald, JetBrains Mono) — extract to `site.css` and `_includes/nav.html`
- CSS variables: `--snow: #EDEFEB`, `--deep: #0B2738`, `--navy: #163b52`, `--accent: #6FB5C8` — these are the LFT brand tokens, shared across all 20 files

### Established Patterns
- SLC Eats uses `templateFormats: ["html"]` — all `.html` files are processed as Nunjucks. LFT follows same convention.
- SLC Eats uses `js-yaml` npm package via `addDataExtension("yaml")` — required as a dependency
- SLC Eats does NOT use a `src/` directory — all files live at project root; LFT matches this

### Integration Points
- `trips.yaml` slug field is the source of truth for trip page URLs (`/trips/{slug}/`) AND Phase 3 Stripe function (`?trip={slug}`)
- `netlify.toml` functions dir must point to `netlify/functions/` for Phase 3 serverless functions
- Netlify Identity (Phase 2) requires `/admin` to be passed through — add `addPassthroughCopy("admin")` in `eleventy.config.js` now, even though CMS files come in Phase 2

</code_context>

<specifics>
## Specific Ideas

- Copy `eleventy.config.js` from SLC Eats as the starting point and modify field names (tours → trips, etc.)
- The trip collection permalink template: `/trips/{{ trip.slug }}/` using 11ty's `pagination` or `collections` approach
- Netlify auto-deploy: push to `main` triggers build — no branch deploy configuration needed for v1
- Custom domain reassignment: `livefreetours.com` is already registered on Netlify via Namecheap. Create a new Netlify site, connect the GitHub repo, then reassign the domain from the old site to the new one in Netlify dashboard (no DNS record changes required)

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 1-build-system-and-deployment*
*Context gathered: 2026-05-05*
