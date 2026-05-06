# Live Free Tours — Infrastructure Setup

## What This Is

Live Free Tours is a ski/adventure travel company co-founded by Jayden Korber and Ted Hinnenkamp offering curated group trips (Myoko, Niseko, Dolomites, and more). This project converts the existing static HTML site at livefreetours.com into a fully operational booking platform — the same production stack used by SLC Eats (slceatsfoodtours.com): 11ty/Eleventy build system, Netlify hosting + serverless functions, Stripe full-payment checkout, Resend transactional email, Google Calendar booking integration, and Decap CMS for content management.

## Core Value

A visitor can browse trips, pay in full via Stripe, and immediately receive a confirmation email — all without Jayden touching anything manually.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Site converted from plain HTML to 11ty/Eleventy build system
- [ ] Deployed to Netlify with auto-deploy from GitHub on push to main
- [ ] Decap CMS at /admin for editing trips, pricing, and content from the browser
- [ ] Stripe full-payment checkout for trip bookings
- [ ] Resend sends owner notification + customer confirmation on booking
- [ ] Google Calendar receives a booking event automatically on successful payment
- [ ] Stripe webhook validates payment before triggering emails/calendar
- [ ] Systems & logins tracked in a Google Sheet (matching SLC Eats format)

### Out of Scope

- Partial deposits / payment plans — user wants full payment only
- Custom booking portal / customer login — not needed for v1
- CampMinder / Dynamics integration — LFT operates separately from TFT systems

## Context

- **Reference implementation:** ~/Desktop/slceats-site — full working implementation of this exact stack. Copy patterns directly.
- **Current LFT site:** ~/Desktop/live-free-tours-site — 20 static HTML files, no build system, no git-tracked deployments.
- **Live site:** livefreetours.com — already hosted on Netlify (DNS via Namecheap). No DNS migration needed; just create a new Netlify site, connect the GitHub repo, and reassign the custom domain.
- **GitHub:** jpkorber account — same as SLC Eats repo.
- **Email:** hello@livefreetours.com — confirmed sending domain for Resend.
- **Stripe:** Existing jpkorber@gmail.com Stripe account — same account as SLC Eats.
- **SLC Eats stack:** 11ty + Netlify functions (create-checkout, stripe-webhook, get-availability) + Decap CMS + Resend + Google Calendar OAuth.
- **Co-founder:** Ted Hinnenkamp — may need CMS access too.

## Constraints

- **Tech stack:** Must match SLC Eats exactly (11ty, Netlify, Stripe, Resend, Decap CMS) — proven, already understood
- **GitHub account:** jpkorber — existing account, no new org needed
- **Email domain:** hello@livefreetours.com must be the Resend sender — requires DKIM/SPF records on livefreetours.com DNS
- **Stripe:** Full payment (not deposit) — checkout creates a payment_intent for the full trip price

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Convert to 11ty (not keep plain HTML) | Decap CMS requires a build layer to commit content edits back to GitHub | — Pending |
| Single `trip.njk` collection template (not per-trip HTML files) | 20 individual HTML files → one template + YAML data; consistent across all trips, trivial to add new ones | — Pending |
| Trip status: open / almost_full / closed | Status drives UI badge and disables booking button; server-side create-checkout also rejects closed trips to prevent race conditions | — Pending |
| Full payment via Stripe (not deposits) | LFT trip prices are fixed; collect everything upfront | — Pending |
| Per-trip Stripe Price IDs in `_data/trips.yaml` (not env vars) | Adding a new trip = YAML entry only, no code or env var changes; Price IDs are not secret, safe to commit | — Pending |
| Stripe test mode end-to-end before live keys | Full booking flow verified in test mode before any real money moves | — Pending |
| Resend DNS records added at Phase 4 start | Propagation takes up to 48hrs; adding early prevents idle wait at end of phase | — Pending |
| YOLO execution mode | Jayden trusts the process, wants fast execution without approval gates | — Pending |
| Copy SLC Eats stack exactly | Already battle-tested, Jayden knows how it works, no new tools to learn | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-05 after initialization*
