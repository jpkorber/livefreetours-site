# Roadmap: Live Free Tours — Infrastructure Setup

## Overview

Five phases convert the existing 20-file static HTML site into a fully automated booking platform. Phase 1 establishes the 11ty build system and Netlify deployment pipeline. Phase 2 layers Decap CMS on top so content can be edited from the browser. Phase 3 wires up Stripe full-payment checkout via Netlify functions. Phase 4 connects Resend transactional email and Google Calendar so every confirmed booking triggers a notification and a calendar event without manual intervention. Phase 5 creates the systems-tracking Google Sheet that keeps logins, costs, and env vars organized. The entire stack mirrors SLC Eats (slceatsfoodtours.com) exactly.

## Phases

- [ ] **Phase 1: Build System & Deployment** - Convert static HTML to 11ty, push to GitHub, connect Netlify with custom domain
- [ ] **Phase 2: Decap CMS** - Add /admin, enable Netlify Identity, define CMS collections for trips and content
- [ ] **Phase 3: Stripe Payments** - Per-trip Stripe Price IDs in trips.yaml, create-checkout function accepts trip slug, booking buttons on each trip page
- [ ] **Phase 4: Email & Calendar** - Resend domain setup, confirmation emails, Google Calendar OAuth and event creation
- [ ] **Phase 5: Systems Sheet** - Google Sheet tracking all systems, logins, costs, and env vars

## Phase Details

### Phase 1: Build System & Deployment
**Goal**: The site builds with 11ty, lives in a GitHub repo, and auto-deploys to Netlify at livefreetours.com on every push to main
**Depends on**: Nothing (first phase)
**Requirements**: BUILD-01, BUILD-02, BUILD-03, BUILD-04, HOST-01, HOST-02, HOST-03, HOST-04
**Success Criteria** (what must be TRUE):
  1. `npm run build` produces a `dist/` directory of HTML pages from 11ty templates and `_data/` YAML files
  2. A GitHub repo at `jpkorber/livefreetours-site` exists with the full project committed
  3. Netlify site is connected to the repo and a push to `main` triggers an automatic deploy
  4. livefreetours.com resolves to the Netlify-hosted site (custom domain connected and DNS propagated)
**Plans**: 6 plans

Plans:
- [ ] 01-01-PLAN.md — Build config: package.json, .eleventy.js, netlify.toml, .gitignore
- [ ] 01-02-PLAN.md — Data layer: _data/trips.yaml (12 destinations), _data/global.yaml
- [ ] 01-03-PLAN.md — Templates: _includes/ (head/nav/footer/nav-script), trip.njk, trips.html
- [ ] 01-04-PLAN.md — Static pages: site.css extraction, convert 8 pages to NJK includes
- [ ] 01-05-PLAN.md — GitHub: create jpkorber/livefreetours-site, initial commit, push
- [ ] 01-06-PLAN.md — Netlify: create site, connect GitHub repo, reassign livefreetours.com domain

**UI hint**: yes

### Phase 2: Decap CMS
**Goal**: Jayden (and optionally Ted) can edit trip content, pricing, and page copy from the browser at livefreetours.com/admin without touching code
**Depends on**: Phase 1
**Requirements**: CMS-01, CMS-02, CMS-03, CMS-04
**Success Criteria** (what must be TRUE):
  1. Visiting `/admin` loads the Decap CMS interface
  2. A user can authenticate via Netlify Identity and access the CMS editor
  3. CMS collections cover trips, global settings, and page copy (matching SLC Eats schema)
  4. Saving a content edit commits to GitHub and triggers a Netlify deploy automatically
**Plans**: TBD
**UI hint**: yes

### Phase 3: Stripe Payments
**Goal**: A visitor can click "Book Now" on any open trip, pay the full amount via Stripe Checkout, and land on a success page — closed trips reject booking server-side; the entire flow is verified in test mode before live keys are used
**Depends on**: Phase 1
**Requirements**: PAY-01, PAY-02, PAY-03, PAY-04, PAY-05, PAY-06, PAY-07, PAY-08, ENV-01, ENV-02
**Success Criteria** (what must be TRUE):
  1. Each trip page shows a Book Now button when status is `open` or `almost_full`; button is disabled/hidden when status is `closed`
  2. `create-checkout.js` rejects requests for closed trips with a 400 before creating any Stripe session
  3. `create-checkout.js` reads the Stripe Price ID from `_data/trips.yaml` by slug and creates a Checkout Session with trip name in metadata
  4. Completing payment redirects to the configured success URL; the `stripe-webhook` function validates the event using the production webhook signing secret
  5. Full end-to-end test passes in Stripe test mode (test card → webhook fires → 200 response) before switching to live keys
  6. All secrets stored as Netlify env vars; production webhook secret (not local CLI secret) used
**Plans**: TBD

### Phase 4: Email & Calendar
**Goal**: Every confirmed Stripe payment automatically sends a customer confirmation and owner notification via Resend, and creates a Google Calendar booking event — DNS records go in at phase start to avoid propagation delays
**Depends on**: Phase 3
**Requirements**: EMAIL-01, EMAIL-02, EMAIL-03, EMAIL-04, GCAL-01, GCAL-02, GCAL-03, ENV-01, ENV-02
**Success Criteria** (what must be TRUE):
  1. Resend DKIM and SPF DNS records added to livefreetours.com at the start of this phase; domain verified before testing emails
  2. A completed Stripe payment triggers an owner notification to `hello@livefreetours.com` including trip name and customer info
  3. A completed Stripe payment triggers a confirmation email to the customer with trip name and next steps
  4. A completed Stripe payment creates a Google Calendar event with trip name, dates, and customer info
  5. All Resend and Google Calendar credentials stored as Netlify env vars
**Plans**: TBD

### Phase 5: Systems Sheet
**Goal**: A single Google Sheet documents every system, login, cost, and env var for Live Free Tours so nothing is lost or forgotten
**Depends on**: Phase 4
**Requirements**: SYS-01
**Success Criteria** (what must be TRUE):
  1. A Google Sheet exists covering all Live Free Tours systems (Netlify, GitHub, Stripe, Resend, Google Calendar, Decap CMS)
  2. The sheet includes logins, costs, env var names and locations, matching the format of the SLC Eats reference sheet
**Plans**: TBD

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Build System & Deployment | 0/6 | Not started | - |
| 2. Decap CMS | 0/TBD | Not started | - |
| 3. Stripe Payments | 0/TBD | Not started | - |
| 4. Email & Calendar | 0/TBD | Not started | - |
| 5. Systems Sheet | 0/TBD | Not started | - |
