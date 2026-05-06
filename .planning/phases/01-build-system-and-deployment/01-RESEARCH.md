# Phase 1: Build System & Deployment - Research

**Researched:** 2026-05-05
**Domain:** 11ty/Eleventy build system, Nunjucks templates, Netlify deployment, GitHub repo setup
**Confidence:** HIGH

## Summary

Phase 1 converts 21 standalone static HTML files into an 11ty-powered site with a single `trip.njk` collection template, shared Nunjucks includes, and extracted `site.css`. The reference implementation at `~/Desktop/slceats-site` is the definitive pattern source — its `.eleventy.js` config, `netlify.toml`, `package.json` scripts, and `_includes/` structure map directly to what LFT needs with minimal changes.

The key technical addition vs. SLC Eats is the trip collection template. SLC Eats has no collection-based page generation — all its pages are individual HTML files. LFT introduces the first collection in this stack: `trip.njk` uses 11ty pagination (`size: 1`) to generate one page per entry in `_data/trips.yaml`, with a custom permalink of `/trips/{{ trip.slug }}/`. This is a well-documented, standard 11ty pattern.

The GitHub repo (`jpkorber/livefreetours-site`) does not exist yet. The existing git repo at `~/Desktop/live-free-tours-site` has no remote set — it only tracks `.planning/` files. The domain `livefreetours.com` is on Netlify already. Moving it to a new Netlify site requires: remove domain from old site, add to new site — no DNS record changes needed since both sites are in the same Netlify account.

**Primary recommendation:** Copy `.eleventy.js` from SLC Eats verbatim, rename `tours` references to `trips`, add `addPassthroughCopy("admin")` for Phase 2 CMS prep, then build the trip collection template using the verified pagination-with-data-file pattern.

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

- **D-01:** Trip pages live at `/trips/{slug}/` — e.g., `/trips/myoko-2026/`. The `slug` field in `trips.yaml` is used as-is by 11ty's collection permalink.
- **D-02:** `/trips/` is the dedicated trip listing page (index of all trips). Individual trip pages live under this prefix.
- **D-03:** Extract shared CSS from inline `<style>` blocks into a single `site.css` file at the project root. Pass through via `addPassthroughCopy("site.css")` in `eleventy.config.js`. All templates link to `/site.css`. Matches SLC Eats pattern exactly.
- **D-04:** Per-trip CSS overrides (hero background image, any destination-specific color tweaks) stay as a `<style>` block inline inside `trip.njk`, populated from `trips.yaml` data fields (e.g., `hero_image`, `accent_color`).
- **D-05:** All 7 non-trip static pages (about, faq, contact, how-to-book, payment-info, whats-included, insurance) get full NJK conversion in Phase 1 — shared nav/footer `_includes`, `site.css` link, same layout structure as trip pages.
- **D-06:** Preserve existing HTML content exactly during conversion. Phase 1 is a build system migration, not a content rewrite.

### Claude's Discretion

- Exact `_includes` file names and structure (e.g., `nav.html`, `footer.html`, `head.html`) — follow SLC Eats naming conventions
- Whether to use a `base.njk` layout vs. inline includes per page — follow whichever SLC Eats uses
- `trips.yaml` field for trip-specific CSS values (e.g., `hero_image`, `accent_color`) — add sensible fields derived from existing HTML per-trip styles
- How many trips to include in initial `trips.yaml` — include all currently live destinations (Myoko, Niseko) plus near-term (Dolomites); stub others as `status: closed`

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| BUILD-01 | Site builds with 11ty/Eleventy | `.eleventy.js` config pattern from SLC Eats is verified working; `@11ty/eleventy ^2.0.1` confirmed current |
| BUILD-02 | Single `trip.njk` collection template | 11ty pagination with `data: trips`, `size: 1`, `alias: trip`, `permalink: "trips/{{ trip.slug }}/index.html"` is verified pattern |
| BUILD-03 | Other content data in `_data/` YAML files | `js-yaml 4.1.1` + `addDataExtension("yaml")` verified working in SLC Eats |
| BUILD-04 | Build output to `dist/` | `dir.output: "dist"` confirmed in SLC Eats `.eleventy.js` |
| BUILD-05 | `package.json` with `npm run build` | Exact scripts copied from SLC Eats `package.json` |
| HOST-01 | GitHub repo at `jpkorber/livefreetours-site` | Repo does not exist yet; `gh repo create` is the creation step |
| HOST-02 | Netlify site connected to GitHub repo | Standard Netlify-GitHub connection; no obstacles identified |
| HOST-03 | `netlify.toml` configures build, publish, functions dir | SLC Eats `netlify.toml` is the base; remove `get-availability` function section for Phase 1 |
| HOST-04 | `livefreetours.com` connected to new Netlify site | Remove from old site, add to new site — no DNS changes needed (same Netlify account) |
</phase_requirements>

---

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Static page rendering | Frontend (11ty build) | — | All HTML generated at build time; no server rendering |
| Trip data (prices, dates, status) | `_data/trips.yaml` | — | Single source of truth; drives both templates and Phase 3 Stripe function |
| Shared styles | `site.css` (passthrough) | Per-trip inline `<style>` in `trip.njk` | Global tokens extracted; per-trip hero images stay inline |
| Navigation / footer | `_includes/nav.html`, `_includes/footer.html` | — | Shared across all 28 output pages |
| Build orchestration | `package.json` + `.eleventy.js` | `netlify.toml` | Local build + CI build in sync |
| Deployment | Netlify (auto-deploy from GitHub) | — | Push to `main` triggers build; no manual deploy steps after setup |
| Domain management | Netlify DNS (existing) | — | Domain already on Netlify; reassignment is account-internal |

---

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| @11ty/eleventy | ^2.0.1 | Static site generator | Already running in SLC Eats; `templateFormats: ["html"]` + Nunjucks engine is proven |
| js-yaml | 4.1.1 | Parse `.yaml` data files | Required by `addDataExtension("yaml")` in `.eleventy.js`; already in SLC Eats |

[VERIFIED: npm registry — `npm view @11ty/eleventy version` returned `3.1.5`; `npm view js-yaml version` returned `4.1.1`]

**Note on versions:** SLC Eats `package.json` pins `@11ty/eleventy: ^2.0.1`. The latest published version is `3.1.5`. SLC Eats runs on 2.x. For maximum compatibility with the exact reference implementation, pin at `^2.0.1` to match SLC Eats exactly. Upgrading to 3.x is not blocked but untested in this stack.

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| gh CLI | system | Create GitHub repo, verify setup | HOST-01 creation step |
| netlify CLI | optional | Local function testing (Phase 3) | Not required for Phase 1 |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `@11ty/eleventy ^2.0.1` | `^3.x` | 3.x uses ES modules syntax (`export default`); 2.x uses CommonJS (`module.exports`). SLC Eats uses CJS. Copy SLC Eats = use 2.x. |
| `.eleventy.js` (CJS) | `eleventy.config.js` (ESM) | Same rationale — SLC Eats uses `.eleventy.js`, follow exactly. |

**Installation:**
```bash
cd ~/Desktop/live-free-tours-site
npm init -y
npm install --save-dev @11ty/eleventy
npm install js-yaml
```

---

## Architecture Patterns

### System Architecture Diagram

```
_data/trips.yaml          _data/global.yaml
     |                          |
     v                          v
trip.njk (pagination)    index.html / about.html / etc.
size: 1, alias: trip     (NJK-processed HTML files)
     |                          |
     | generates N pages        | generates 1 page each
     v                          v
dist/trips/myoko-2026/    dist/index.html
dist/trips/niseko-2026/   dist/about/index.html
dist/trips/dolomites-2026/     ...
     |                          |
     +----------+---------------+
                |
          _includes/
          nav.html
          footer.html
          head.html
                |
          site.css (passthrough)
          assets/ (passthrough)
                |
                v
           dist/ (Netlify publish dir)
                |
                v
       Netlify (GitHub auto-deploy)
                |
                v
       livefreetours.com
```

### Recommended Project Structure

```
live-free-tours-site/
├── .eleventy.js             # Config: js-yaml, passthrough, dir.output: "dist"
├── package.json             # scripts: build, dev
├── netlify.toml             # build command, publish: dist, functions: netlify/functions
├── site.css                 # Extracted shared CSS (passthrough)
├── _data/
│   ├── trips.yaml           # Trip collection data (slug, name, hero_image, etc.)
│   └── global.yaml          # Site-wide data (site name, email, nav copy)
├── _includes/
│   ├── head.html            # <head> block: meta, fonts, site.css link
│   ├── nav.html             # Fixed nav with SVG logo + nav-links
│   ├── footer.html          # Footer with nav links
│   └── nav-script.html      # Mobile nav JS (matches existing)
├── trip.njk                 # Collection template: pagination over trips.yaml
├── trips.html               # Trip listing page (loops over trips data)
├── index.html               # Home page (NJK-processed)
├── about.html               # Static pages (NJK-processed)
├── faq.html
├── contact.html
├── how-to-book.html
├── payment-info.html
├── whats-included.html
├── insurance.html
├── netlify/
│   └── functions/           # Empty in Phase 1; populated in Phase 3
├── admin/                   # Empty dir in Phase 1; populated in Phase 2 (passthrough)
└── dist/                    # Build output (gitignored)
```

### Pattern 1: 11ty Config (copy from SLC Eats .eleventy.js)

**What:** Registers js-yaml data extension, passthrough copies, ignores non-template files, sets output dir.
**When to use:** This IS the entire `.eleventy.js` for LFT.

```javascript
// Source: ~/Desktop/slceats-site/.eleventy.js (verified working)
const yaml = require("js-yaml");

module.exports = function(eleventyConfig) {
  eleventyConfig.addDataExtension("yaml", contents => yaml.load(contents));

  eleventyConfig.addPassthroughCopy("site.css");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("admin");  // Phase 2 CMS prep — add now

  // Ignore non-template files at root
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.ignores.add("docs/**");

  return {
    dir: {
      input: ".",
      output: "dist",
      includes: "_includes",
      data: "_data"
    },
    htmlTemplateEngine: "njk",
    templateFormats: ["html"],
    pathPrefix: "/"
  };
};
```

**LFT modifications from SLC Eats:**
- Replace `addPassthroughCopy("styles.css")` + `addPassthroughCopy("mobile.css")` with `addPassthroughCopy("site.css")`
- Remove `addPassthroughCopy("_redirects")` (LFT doesn't have this file)
- Remove `eleventyConfig.ignores.add("canvas.html")` etc. (SLC Eats-specific ignores)
- Add `admin` passthrough now (even though Phase 2 creates admin files)

### Pattern 2: Trip Collection Template (trip.njk)

**What:** Single Nunjucks template that generates one page per trip from `_data/trips.yaml`.
**When to use:** This is how BUILD-02 works — one file generates all `/trips/{slug}/` pages.

```nunjucks
---
pagination:
  data: trips
  size: 1
  alias: trip
permalink: "trips/{{ trip.slug }}/index.html"
---
<!DOCTYPE html>
<html lang="en">
<head>
{% include "head.html" %}
<style>
  .trip-hero-bg {
    background-image: url('{{ trip.hero_image }}');
  }
  {% if trip.accent_color %}
  :root { --trip-accent: {{ trip.accent_color }}; }
  {% endif %}
</style>
</head>
<body>
{% include "nav.html" %}
<!-- Trip-specific content using {{ trip.name }}, {{ trip.description }}, etc. -->
{% include "footer.html" %}
</body>
</html>
```

[VERIFIED: 11ty official docs at https://www.11ty.dev/docs/pagination/]

**Key details:**
- `data: trips` references `_data/trips.yaml` — the top-level key must match the filename
- `size: 1` = one output page per item
- `alias: trip` = in the template, each item is `trip.field`
- `permalink` uses Nunjucks string interpolation: `"trips/{{ trip.slug }}/index.html"` produces `/trips/myoko-2026/index.html` which Netlify serves as `/trips/myoko-2026/`
- `page` is a reserved word in 11ty — cannot be used as alias

### Pattern 3: trips.yaml Schema (extended from REQUIREMENTS.md)

```yaml
# Source: REQUIREMENTS.md schema + per-trip CSS fields derived from existing HTML
- name: "Myoko Powder Week"
  slug: "myoko-2026"
  destination: "Japan"
  region: "Japan"            # used for filter tabs on /trips/ listing
  dates: "Mar 12–23, 2026"
  duration: "12 days"        # display string for hero stats
  ski_days: "10"             # display string
  group_size: "8–12"         # display string
  departure: "SLC"           # departure airport
  price: 2650
  price_label: "per person"
  description: "..."
  status: "open"             # open | almost_full | closed
  stripe_price_id: "price_xxx"
  hero_image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1800&q=80"
  accent_color: ""           # empty = use --accent default; set for destination-specific overrides
  hero_em_color: "#C4A882"   # color for <em> in h1 (the --dol-warm custom token)
  pass_type: "Ikon Pass"     # "Ikon Pass" | "Epic Pass" | "" for no pass callout
  tags: ["Japan", "Ikon Pass"]  # for filter tabs on listing page
  photo_1: "https://..."     # for photo strip on detail page
  photo_2: "https://..."
  photo_3: "https://..."

- name: "Niseko Deep Powder"
  slug: "niseko-2026"
  # ... same fields
  status: "open"

- name: "Dolomites Ski Week"
  slug: "dolomites-2026"
  # ...
  status: "open"

- name: "Furano Backcountry"
  slug: "furano-2026"
  status: "closed"
  # stub entries: all required fields present, status: closed
```

**Note on per-trip CSS:** Inspecting myoko.html, niseko.html, and dolomites.html reveals:
- The `hero_image` URL is the ONLY CSS value that truly varies per trip (it's in a `background-image: url(...)` style)
- `--dol-warm: #C4A882` appears in myoko.html and niseko.html as a custom warm accent (used for h1 `em` color and section h2 spans)
- All other CSS is identical across trip pages — it all extracts cleanly to `site.css`
- The `chamonix.html` stub introduces `--cham: #C8E6FF` — same pattern, one custom color token per destination

### Pattern 4: netlify.toml (Phase 1 version)

```toml
# Source: ~/Desktop/slceats-site/netlify.toml (modified for Phase 1 — no functions yet)
[build]
  command = "npm install && npx @11ty/eleventy"
  publish = "dist"
  functions = "netlify/functions"

# Phase 3 adds: [[redirects]] for /api/create-checkout and /api/stripe-webhook
# Phase 3 adds: [functions] section with node_bundler and timeouts

[functions]
  node_bundler = "zisi"
```

**Why include `functions = "netlify/functions"` in Phase 1:** The `netlify/functions/` directory must exist (even empty) or Netlify will warn at build time. Create the dir with a `.gitkeep`.

### Pattern 5: SLC Eats _includes Structure (confirmed)

```
_includes/
├── nav.html        # <nav class="site-nav"> ... </nav>
├── footer.html     # <footer class="site-footer"> ... </footer>
├── marquee.html    # Scrolling text band (SLC Eats-specific, LFT doesn't need)
├── nav-script.html # Mobile burger menu JS <script> block
└── newsletter.html # Newsletter signup section (SLC Eats-specific)
```

**LFT _includes to create:**
- `head.html` — `<head>` tag contents (meta, Google Fonts link, site.css link, title placeholder)
- `nav.html` — fixed nav with SVG logo + 8 nav-links + mobile burger
- `footer.html` — footer with links
- `nav-script.html` — existing mobile nav JS extracted verbatim

SLC Eats uses inline `{% include "nav.html" %}` in each page (not a base layout). LFT follows the same convention — no `base.njk` layout file, includes are explicit per page. This matches D-06 (preserve content) since pages aren't wrapped in a layout that could affect them.

### Pattern 6: HTML-to-NJK URL Rewriting

All existing HTML files use relative `.html` extension links:
```html
<a href="trips.html">Trips</a>
<a href="myoko.html">Myoko</a>
```

After conversion these must become:
```html
<a href="/trips/">Trips</a>
<a href="/trips/myoko-2026/">Myoko</a>  <!-- trip pages change URL scheme -->
<a href="/about/">About</a>
```

**Impact on nav include:** `nav.html` must use the new URL scheme. All 8 nav links update.
**Impact on trips.html:** Card links like `<a href="myoko.html">` → `<a href="/trips/myoko-2026/">`.
**Impact on trip pages:** The old `myoko.html`, `niseko.html`, etc. are replaced by `trip.njk` output. The old files are deleted.
**Impact on index.html:** Any cross-links to trip pages update.

### Anti-Patterns to Avoid

- **Using `page` as pagination alias:** `page` is reserved in 11ty (it's the built-in page object). Using it as `alias: page` causes silent failures. Use `alias: trip`.
- **Linking to `.html` files in templates:** After conversion, links become clean URLs (no `.html`). Nav include must use `/trips/`, `/about/`, not `trips.html`, `about.html`.
- **Forgetting `index.html` in permalink:** The permalink `"trips/{{ trip.slug }}/index.html"` produces a directory URL. Without `index.html`, 11ty outputs `trips/myoko-2026.html` (flat file) which doesn't match D-01 clean URLs.
- **Committing `dist/`:** 11ty's output dir must be gitignored. Add `dist/` to `.gitignore` before first commit.
- **Leaving `node_modules/` unignored:** Add to `.gitignore` before initial push.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| YAML parsing in data files | Custom YAML reader | `js-yaml` + `addDataExtension("yaml")` | Already proven in SLC Eats; one line of config |
| Per-trip page generation | Individual HTML files per trip | 11ty pagination over `_data/trips.yaml` | Adding a new trip = YAML entry only, no new file |
| GitHub repo creation | Manual git init + push | `gh repo create jpkorber/livefreetours-site --public --source=. --remote=origin --push` | Single command; sets remote and pushes in one step |
| Netlify build config | Custom CI scripts | `netlify.toml` | Netlify reads this automatically; no dashboard config needed |

---

## Common Pitfalls

### Pitfall 1: trips.yaml top-level key mismatch

**What goes wrong:** If `_data/trips.yaml` starts with `trips:` (a keyed list), the pagination `data:` value must be `trips.trips`. If it's a bare YAML array (no top-level key), `data: trips` works.
**Why it happens:** SLC Eats `tours.yaml` uses a top-level key (`tours: [...]`), so templates reference `tours.tours`. If LFT follows the same pattern, `data: trips.trips` is needed, not `data: trips`.
**How to avoid:** Use a bare YAML array in `trips.yaml` (no top-level key), matching REQUIREMENTS.md schema exactly. Then `data: trips` works cleanly.
**Warning signs:** 11ty builds zero trip pages or throws "Cannot read properties of undefined."

### Pitfall 2: Old .html links broken after NJK conversion

**What goes wrong:** Internal links like `href="myoko.html"` 404 after conversion because the trip page is now at `/trips/myoko-2026/`.
**Why it happens:** All 20 source HTML files cross-link using `.html` extension paths. The nav, footer, trips listing, and trip pages all reference each other.
**How to avoid:** During the NJK conversion of each file, do a full audit of hrefs. The `nav.html` include and `trips.html` listing page are the highest-risk files.
**Warning signs:** Navigation links 404 after `npm run build`; curl the output in `dist/` to verify.

### Pitfall 3: `dist/` committed to git

**What goes wrong:** All 28+ generated HTML files appear as untracked files; the repo becomes polluted.
**Why it happens:** Forgetting `.gitignore` before the first `npm run build`.
**How to avoid:** Create `.gitignore` with `dist/` and `node_modules/` before running any build.
**Warning signs:** `git status` shows hundreds of files under `dist/`.

### Pitfall 4: `admin/` passthrough not added before Phase 2

**What goes wrong:** When Phase 2 creates `admin/index.html` and `admin/config.yml`, they won't be copied to `dist/` unless `addPassthroughCopy("admin")` is in `.eleventy.js`.
**Why it happens:** Only passthrough-copied directories/files appear in `dist/`.
**How to avoid:** Add `addPassthroughCopy("admin")` to `.eleventy.js` in Phase 1, even though the `admin/` dir is empty.
**Warning signs:** Phase 2 builds but `/admin` returns 404.

### Pitfall 5: Netlify domain removal window

**What goes wrong:** Brief downtime (~30 seconds) when domain is removed from old site before it's added to new site.
**Why it happens:** There's no atomic swap — you remove from old, then add to new.
**How to avoid:** Execute the swap during low-traffic hours. The window is minimal (seconds, not minutes). No DNS propagation delay since both sites are on Netlify DNS.
**Warning signs:** N/A — this is expected and brief.

### Pitfall 6: Existing git history contains only .planning/ files

**What goes wrong:** The existing git repo at `~/Desktop/live-free-tours-site` tracks ONLY `.planning/` files. The 20 HTML source files are currently untracked.
**Why it happens:** The repo was initialized for GSD planning files; source HTML was never added.
**How to avoid:** Before pushing to GitHub, add ALL source files (HTML, CSS, config) to git. Verify with `git status` that nothing is missing.
**Warning signs:** GitHub repo has only `.planning/` visible after push.

---

## Code Examples

### trip.njk frontmatter (verified pattern)

```nunjucks
---
pagination:
  data: trips
  size: 1
  alias: trip
permalink: "trips/{{ trip.slug }}/index.html"
---
```

[VERIFIED: https://www.11ty.dev/docs/pagination/ — "Paging a Global Data File" section]

### .eleventy.js (LFT version, adapted from SLC Eats)

```javascript
// Source: ~/Desktop/slceats-site/.eleventy.js (verified working)
const yaml = require("js-yaml");

module.exports = function(eleventyConfig) {
  eleventyConfig.addDataExtension("yaml", contents => yaml.load(contents));

  eleventyConfig.addPassthroughCopy("site.css");
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("admin");

  eleventyConfig.ignores.add("README.md");

  return {
    dir: {
      input: ".",
      output: "dist",
      includes: "_includes",
      data: "_data"
    },
    htmlTemplateEngine: "njk",
    templateFormats: ["html"],
    pathPrefix: "/"
  };
};
```

### package.json (exact copy from SLC Eats)

```json
{
  "name": "livefreetours-site",
  "version": "1.0.0",
  "scripts": {
    "build": "npx @11ty/eleventy",
    "dev": "npx @11ty/eleventy --serve"
  },
  "devDependencies": {
    "@11ty/eleventy": "^2.0.1"
  },
  "dependencies": {
    "js-yaml": "^4.1.1"
  }
}
```

### netlify.toml (Phase 1 — no functions yet)

```toml
[build]
  command = "npm install && npx @11ty/eleventy"
  publish = "dist"
  functions = "netlify/functions"

[functions]
  node_bundler = "zisi"
```

### GitHub repo creation command

```bash
gh repo create jpkorber/livefreetours-site --public --source=. --remote=origin --push
```

[ASSUMED: `gh` CLI is authenticated with the `jpkorber` account — verify with `gh auth status`]

### Netlify domain reassignment (dashboard steps)

1. In Netlify dashboard: navigate to old site > Domain management
2. Click the `...` menu next to `livefreetours.com` > Remove domain
3. Navigate to new site > Domain management > Add a domain > "Add a domain you already own"
4. Enter `livefreetours.com` > follow prompts
5. No DNS record changes required — Netlify DNS CNAME automatically updates

[VERIFIED: Netlify support forum — both sites same account = no DNS changes: https://answers.netlify.com/t/guidance-on-launching-a-new-site-to-replace-existing-site-on-same-netlify-account-with-a-custom-domain/126832]

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `.eleventy.js` (CJS) | `eleventy.config.js` (ESM) | 11ty v3.0 | SLC Eats uses CJS `.eleventy.js`; LFT copies same. ESM is v3-only. |
| Per-page HTML files | Collection template + YAML data | Phase 1 | One `trip.njk` replaces 12 individual trip HTML files |

**Deprecated/outdated:**
- Individual trip HTML files (`myoko.html`, `niseko.html`, etc.): replaced by `trip.njk` collection output. Original files are deleted after conversion — they must not remain in the project root or 11ty will process them as independent templates competing with the collection output.

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | 11ty build | ✓ | (system node) | — |
| npm | package install | ✓ | (system npm) | — |
| gh CLI | HOST-01 repo creation | ✓ | (system gh) | Manual GitHub UI |
| git | source control | ✓ | (system git) | — |
| Netlify account | HOST-02, HOST-04 | ✓ | — | — |

[VERIFIED: `npm view @11ty/eleventy version` and `npm view js-yaml version` ran successfully — npm is available]
[ASSUMED: `gh auth status` is authenticated as `jpkorber` — verify before executing HOST-01]
[ASSUMED: Netlify account associated with `jpkorber` email holds the existing `livefreetours.com` domain — verify domain ownership before domain reassignment step]

---

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None — no test framework in SLC Eats or LFT yet |
| Config file | None |
| Quick run command | `npm run build && ls dist/trips/` |
| Full suite command | `npm run build && find dist/ -name "*.html" \| wc -l` |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| BUILD-01 | `npm run build` exits 0 | smoke | `npm run build` | ❌ Wave 0 |
| BUILD-02 | `dist/trips/myoko-2026/index.html` exists | smoke | `test -f dist/trips/myoko-2026/index.html` | ❌ Wave 0 |
| BUILD-02 | `dist/trips/niseko-2026/index.html` exists | smoke | `test -f dist/trips/niseko-2026/index.html` | ❌ Wave 0 |
| BUILD-03 | `_data/trips.yaml` parses without error | smoke | `node -e "require('js-yaml').load(require('fs').readFileSync('_data/trips.yaml','utf8'))"` | ❌ Wave 0 |
| BUILD-04 | Output dir is `dist/` | smoke | `test -d dist/` | ❌ Wave 0 |
| BUILD-05 | `npm run build` script exists | smoke | `npm run build` | ❌ Wave 0 |
| HOST-01 | GitHub repo exists | manual | `gh repo view jpkorber/livefreetours-site` | ❌ Wave 0 |
| HOST-02 | Netlify auto-deploy on push | manual | Push commit, observe Netlify dashboard | N/A |
| HOST-03 | `netlify.toml` build/publish/functions | smoke | `cat netlify.toml` | ❌ Wave 0 |
| HOST-04 | `livefreetours.com` resolves to new site | manual | `curl -I https://livefreetours.com` | N/A |

### Sampling Rate

- **Per task commit:** `npm run build && ls dist/trips/`
- **Per wave merge:** `npm run build && find dist/ -name "*.html" | wc -l` (expect 28+)
- **Phase gate:** Full build green + `livefreetours.com` resolves before `/gsd-verify-work`

### Wave 0 Gaps

- [ ] `package.json` — must exist before `npm run build` is runnable
- [ ] `.eleventy.js` — must exist before any build test
- [ ] `_data/trips.yaml` — must exist before BUILD-03 test
- [ ] `trip.njk` — must exist before BUILD-02 test
- [ ] `.gitignore` — must exist before git add (prevents committing `dist/` and `node_modules/`)

---

## Security Domain

Phase 1 is a static HTML build system migration with no authentication, no user input, no API calls, and no secrets. ASVS categories V2 (Authentication), V3 (Session Management), V4 (Access Control), V6 (Cryptography) do not apply.

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | No | Phase 2 (Netlify Identity) |
| V3 Session Management | No | Phase 2 |
| V4 Access Control | No | Phase 2 |
| V5 Input Validation | No | No user input in Phase 1 |
| V6 Cryptography | No | Phase 3 (Stripe secrets) |

**Known threat patterns for static site build systems:** None applicable. The only secrets exposure risk is accidentally committing `.env` files — mitigated by `.gitignore` setup in Wave 0.

---

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `gh` CLI is authenticated as `jpkorber` | Environment Availability | HOST-01 command fails; fallback is GitHub UI |
| A2 | Netlify account for `jpkorber` currently holds `livefreetours.com` domain | Code Examples (domain steps) | Domain reassignment procedure changes; may require DNS record edits |
| A3 | Existing Netlify site for livefreetours.com is owned by same account being used to create new site | Common Pitfalls (domain) | Forum noted domain can be stuck in a different developer's account; would require Netlify support |
| A4 | Pin `@11ty/eleventy: ^2.0.1` (matching SLC Eats) rather than upgrading to 3.x | Standard Stack | Minor: 3.x uses ESM but is otherwise compatible; upgrade path is well-documented |

---

## Open Questions

1. **Does `trips.yaml` need `stripe_price_id` entries in Phase 1?**
   - What we know: REQUIREMENTS.md lists `stripe_price_id` as a required schema field. Phase 3 uses it.
   - What's unclear: Myoko/Niseko Stripe Price IDs haven't been created yet (that's Phase 3 work).
   - Recommendation: Include `stripe_price_id: ""` placeholder in all Phase 1 `trips.yaml` entries. The field is present but empty. Phase 3 populates real values.

2. **Do the closed/stub trip pages (chamonix, furano, hakuba, ischgl, queenstown, verbier, swiss, vallenevado, whistler, whistler) get fully converted, or just stubbed?**
   - What we know: 9 trip pages are stubs (~350-400 lines each). D-06 says preserve content exactly.
   - What's unclear: D-01 says all trips use `trip.njk` — but stub trips have sparse content.
   - Recommendation: All trips go through `trip.njk` with `status: closed`. Stub trips render with whatever content exists in the original HTML, extracted to the template. The template handles closed status to disable booking.

---

## Sources

### Primary (HIGH confidence)
- `~/Desktop/slceats-site/.eleventy.js` — verified working 11ty config; exact copy base for LFT
- `~/Desktop/slceats-site/netlify.toml` — verified working Netlify config
- `~/Desktop/slceats-site/package.json` — verified working build scripts
- `~/Desktop/slceats-site/_includes/` — nav.html, footer.html structure reference
- `https://www.11ty.dev/docs/pagination/` — official 11ty pagination docs; verified `size: 1` + `alias` + `permalink` pattern
- npm registry — verified `@11ty/eleventy` current version (`3.1.5`; SLC Eats pins `^2.0.1`) and `js-yaml` (`4.1.1`)

### Secondary (MEDIUM confidence)
- Netlify support forum — domain reassignment within same account requires only remove/re-add, no DNS changes: https://answers.netlify.com/t/guidance-on-launching-a-new-site-to-replace-existing-site-on-same-netlify-account-with-a-custom-domain/126832
- Netlify official docs — assign domain steps: https://docs.netlify.com/manage/domains/manage-domains/assign-a-domain-to-your-site-app/

### Tertiary (LOW confidence)
- None.

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — verified against npm registry and SLC Eats working implementation
- Architecture: HIGH — 11ty pagination pattern verified against official docs; SLC Eats config is proof-of-concept
- Pitfalls: HIGH — derived from direct inspection of source files and known 11ty gotchas (reserved `page` alias, YAML key naming)
- Domain reassignment: MEDIUM — Netlify forum + official docs confirm the process, but assumes same-account ownership

**Research date:** 2026-05-05
**Valid until:** 2026-06-05 (stable stack; 11ty and Netlify are slow-moving)
