# Requirements — Live Free Tours Infrastructure

## v1 Requirements

### Data Schema (lock this in first — affects all phases)

`_data/trips.yaml` is the single source of truth for all trip data. Every trip entry must have:

```yaml
- name: "Myoko Powder Week"
  slug: "myoko-2026"          # used in URL + Stripe API call
  destination: "Japan"
  dates: "Jan 15–22, 2027"
  price: 2650                 # integer USD, no $ sign
  price_label: "per person"
  description: "..."
  status: "open"              # open | almost_full | closed
  stripe_price_id: "price_xxx" # from Stripe dashboard (not secret)
  image: "/assets/myoko.jpg"
```

Status values drive the UI badge and gate bookings:
- `open` → green badge, Book Now button active
- `almost_full` → yellow badge, Book Now button active
- `closed` → red badge, Book Now button disabled (create-checkout rejects closed trips server-side too)

### Build System
- [ ] **BUILD-01**: Site builds with 11ty/Eleventy — HTML pages generated from templates + data files
- [ ] **BUILD-02**: Trip pages use a single `trip.njk` collection template — one template renders all trips from `_data/trips.yaml` (not individual HTML files per trip)
- [ ] **BUILD-03**: Other content data lives in `_data/` YAML files (global settings, page copy)
- [ ] **BUILD-04**: Build output goes to `dist/` directory (Netlify publish dir)
- [ ] **BUILD-05**: `package.json` defines build command (`npm run build` → `npx @11ty/eleventy`)

### Hosting & Deployment
- [ ] **HOST-01**: GitHub repo created at `jpkorber/livefreetours-site`
- [ ] **HOST-02**: New Netlify site created and connected to GitHub repo, auto-deploys on push to `main`
- [ ] **HOST-03**: `netlify.toml` configures build command, publish dir, and functions dir
- [ ] **HOST-04**: `livefreetours.com` custom domain connected to the new Netlify site (domain already on Netlify via Namecheap — just reassign, no DNS record changes needed)

### CMS
- [ ] **CMS-01**: Decap CMS at `/admin` (index.html + config.yml)
- [ ] **CMS-02**: Netlify Identity enabled for CMS authentication (git-gateway backend)
- [ ] **CMS-03**: CMS `trips` collection maps to `_data/trips.yaml` — fields: name, slug, destination, dates, price, price_label, description, status (select: open/almost_full/closed), stripe_price_id, image
- [ ] **CMS-04**: CMS also covers global settings and page copy collections
- [ ] **CMS-05**: Content edits commit directly to GitHub and trigger a Netlify deploy

### Payments (Stripe)
- [ ] **PAY-01**: `_data/trips.yaml` includes `stripe_price_id` per trip — each trip has its own Stripe Product + Price in the dashboard; Price IDs are not secret and are safe to commit
- [ ] **PAY-02**: `create-checkout.js` accepts `?trip=<slug>`, looks up the trip in `_data/trips.yaml`, rejects with 400 if trip not found or `status === "closed"`, then creates a Stripe Checkout Session with the trip's Price ID and trip name/slug in session metadata
- [ ] **PAY-03**: All Phase 3 work done in Stripe test mode first; full end-to-end test (test card → webhook → email → calendar) passes before switching to live keys
- [ ] **PAY-04**: Each trip page renders a Book Now button if `status === "open"` or `status === "almost_full"`; button is disabled/hidden if `status === "closed"`
- [ ] **PAY-05**: Netlify function `stripe-webhook.js` — validates `checkout.session.completed` events using webhook signing secret; trip name/slug read from session metadata
- [ ] **PAY-06**: Stripe webhook registered at `/.netlify/functions/stripe-webhook` in Stripe dashboard (production webhook secret stored in Netlify env, not the local CLI secret)
- [ ] **PAY-07**: Success and cancel redirect URLs configured in checkout session
- [ ] **PAY-08**: Adding a new trip = create Stripe Product + Price, add entry to `_data/trips.yaml` with `stripe_price_id` — zero code changes

### Email (Resend)
- [ ] **EMAIL-01**: Resend `livefreetours.com` sending domain configured and DKIM/SPF DNS records added at the START of Phase 4 (propagation takes up to 48hrs — add early, verify later)
- [ ] **EMAIL-02**: Domain verified in Resend before any email functions are tested
- [ ] **EMAIL-03**: On successful payment, owner notification sent to `hello@livefreetours.com` including trip name, customer name, and email
- [ ] **EMAIL-04**: On successful payment, customer confirmation sent to the booking email with trip name and next steps

### Google Calendar
- [ ] **GCAL-01**: Google Cloud project with OAuth credentials for Calendar API
- [ ] **GCAL-02**: Refresh token obtained and stored in Netlify env vars
- [ ] **GCAL-03**: On successful payment, booking event created in Google Calendar with trip name, dates, and customer info

### Environment & Config
- [ ] **ENV-01**: All secrets stored as Netlify environment variables (not in code)
- [ ] **ENV-02**: Required env vars: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `GCAL_CLIENT_ID`, `GCAL_CLIENT_SECRET`, `GCAL_REFRESH_TOKEN`, `GCAL_CALENDAR_ID`

### Systems Tracking
- [ ] **SYS-01**: Google Sheet created tracking all systems, logins, costs, and env vars for Live Free Tours (matching format of SLC Eats sheet `1l3vwUd3nUfm46meGbNbXYHq2ZvUdPo5tbIgYjRnwElU`)

---

## v2 Requirements (Deferred)

- Ted Hinnenkamp CMS co-admin access — set up after initial launch
- Discount codes / promo pricing — future
- Partial payment / installment plans — explicitly out of scope for v1

---

## Out of Scope

- Custom customer accounts / login portal — Stripe handles receipts natively
- CampMinder / Dynamics integration — LFT is separate from TFT systems
- Multi-currency — USD only
- Mobile app — web only

---

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| BUILD-01 | Phase 1 | Pending |
| BUILD-02 | Phase 1 | Pending |
| BUILD-03 | Phase 1 | Pending |
| BUILD-04 | Phase 1 | Pending |
| BUILD-05 | Phase 1 | Pending |
| HOST-01 | Phase 1 | Pending |
| HOST-02 | Phase 1 | Pending |
| HOST-03 | Phase 1 | Pending |
| HOST-04 | Phase 1 | Pending |
| CMS-01 | Phase 2 | Pending |
| CMS-02 | Phase 2 | Pending |
| CMS-03 | Phase 2 | Pending |
| CMS-04 | Phase 2 | Pending |
| CMS-05 | Phase 2 | Pending |
| PAY-01 | Phase 3 | Pending |
| PAY-02 | Phase 3 | Pending |
| PAY-03 | Phase 3 | Pending |
| PAY-04 | Phase 3 | Pending |
| PAY-05 | Phase 3 | Pending |
| PAY-06 | Phase 3 | Pending |
| PAY-07 | Phase 3 | Pending |
| PAY-08 | Phase 3 | Pending |
| ENV-01 | Phase 3 | Pending |
| ENV-02 | Phase 3 | Pending |
| EMAIL-01 | Phase 4 | Pending |
| EMAIL-02 | Phase 4 | Pending |
| EMAIL-03 | Phase 4 | Pending |
| EMAIL-04 | Phase 4 | Pending |
| GCAL-01 | Phase 4 | Pending |
| GCAL-02 | Phase 4 | Pending |
| GCAL-03 | Phase 4 | Pending |
| SYS-01 | Phase 5 | Pending |
