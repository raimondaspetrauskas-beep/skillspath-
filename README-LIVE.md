# SkillsPath — Live Data Starter Kit

This pack wires your API to **real job postings** (Adzuna) and stores time series in **Vercel KV** so your charts show live + history.

## What you got
- `lib/skills-taxonomy.ts` — small skill list + synonyms (expand over time).
- `lib/skills-extract.ts` — simple extractor that counts skills in job text.
- `pages/api/skills/live.ts` — fetches Adzuna, derives skill % share (cached in KV ~30 min). Falls back to mock if no keys.
- `pages/api/skills/trajectory.ts` — returns last snapshots from KV; falls back to mock multi‑year series.
- `pages/api/skills/disruption.ts` — computes a simple disruption index from snapshots; falls back to mock.
- `pages/api/cron/daily.ts` — cron endpoint that snapshots daily and fills KV (requires `CRON_SECRET`).

Your existing front‑end endpoints (`/api/skills/*`) already match these, so it should "just work" after env vars are set.

---

## Set up (10–15 min)

### 1) Adzuna API (free dev tier)
- Create an account at Adzuna and get `app_id` and `app_key`.
- In **Vercel → Project → Settings → Environment Variables**, add:
  - `ADZUNA_APP_ID` — your app id
  - `ADZUNA_APP_KEY` — your app key

### 2) Vercel KV (Upstash)
- In Vercel, add the **KV** integration to your project.
- It will populate:
  - `KV_REST_API_URL`
  - `KV_REST_API_TOKEN`
- Install dependency in your project: `@vercel/kv` (already used by these routes).

### 3) Public site URL + cron secret
- Add:
  - `NEXT_PUBLIC_SITE_URL = https://www.skillspath.app` (or your preview URL for testing)
  - `CRON_SECRET = <choose-a-random-string>`

### 4) Vercel Cron job
- Project → **Settings → Cron Jobs** → **Add**:
  - Path: `/api/cron/daily?secret=<your-CRON_SECRET>`
  - Schedule: `0 6 * * *` (daily 06:00 UTC), or pick your time.

> For manual testing you can hit `/api/cron/daily?secret=...` from the browser once.

---

## How the live data works

1. `/api/skills/live` pulls 150–300 recent postings from Adzuna for the selected region (US/EU/NL seed) and counts skills using a dictionary approach.
2. It returns **% of postings** mentioning each skill (not demand truth, but a good directional signal).
3. The endpoint caches results in **KV** for ~30 minutes.
4. `/api/cron/daily` snapshots the current shares into KV and keeps a sorted list of dates per region.
5. `/api/skills/trajectory` reads snapshots and renders a mini time‑series; `/api/skills/disruption` computes a volatility‑like index from deltas.

---

## Extending quality later

- **Taxonomy:** Replace the dictionary with ESCO (EU skills) or O*NET. You can ship a JSON of 300–1,000 skills and map synonyms.
- **Extraction:** Swap to a light NLP model (e.g., spaCy + SkillNer) for better matching, or use embeddings.
- **More sources:** Add another job API (e.g., Jooble, Arbeitnow JSON) and merge counts.
- **De‑duplication:** Filter duplicate jobs by normalized title + company + city.
- **Normalization:** Weight by category or remove near‑duplicate descriptions.
- **Forecast:** Fit a simple rolling model on the snapshots to project near‑term trends.

---

## Local sanity checks
- `/api/skills/live?region=NL` — should return JSON with `pct` values.
- `/api/skills/trajectory` — will return fallback until the cron has stored at least 2 snapshots.
- `/api/skills/disruption` — needs 3+ snapshots for a custom index; otherwise fallback.

---

## Notes
- This is **directional** data. Always label as “share of recent postings mentioning skill”.
- Respect Adzuna TOS: keep request volumes low (cron 1×/day + cache) and link back if you show individual postings later.
