---
plan: "01-02"
phase: 1
status: complete
completed: 2026-05-05
---

## Summary

Created the two YAML data files that power the entire site data layer.

## What Was Built

- `_data/trips.yaml` — 12 trip entries as a bare YAML array. myoko-2026 and niseko-2027 are `status: open`; all 10 others are `status: closed`. Every entry has all required schema fields including `stripe_price_id: ""` placeholder.
- `_data/global.yaml` — Site-wide settings: site_name, site_tagline, email (hello@livefreetours.com), footer_tagline, copyright, and 8 nav_links with clean URLs.

## Verification

- `node -e "y.load(...trips.yaml)"` exits 0 — 12 entries parsed
- Open trips: `['myoko-2026', 'niseko-2027']` confirmed
- global.email confirmed: `hello@livefreetours.com`
- 8 nav_links confirmed, all using clean URL paths

## Self-Check: PASSED
