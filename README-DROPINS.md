# SkillsPath Drop-ins

## 1) Footer + Analytics + /api/subscribe
**Files:**
- `components/Footer.tsx`
- `lib/analytics.ts`
- `pages/api/subscribe.ts`

**How to use:**
- In your page (e.g. `pages/index.tsx`), import and place the footer at the bottom:
  ```tsx
  import Footer from "@/components/Footer";
  // ...
  <Footer />
  ```
- To track events with Plausible:
  ```tsx
  import { track } from "@/lib/analytics";
  <Button onClick={() => track("Start Micro Task", { id: "data-reasoning" })}>Start</Button>
  ```
- To capture emails via `/api/subscribe`:
  ```ts
  await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, source: "digest" }) });
  ```

**Production tip:** In Vercel → Project → Settings → Environment Variables, set:
- `SUBSCRIBE_WEBHOOK_URL` → a Zapier/Make/Formspree webhook (or your own endpoint).
- `SUBSCRIBE_WEBHOOK_SECRET` → optional shared secret that will be sent as `X-Subscribe-Secret` header.

If not set, the API will just log to serverless logs and still return `{ ok: true }`.

---

## 2) Basic Live Data API (for charts)
**Files:**
- `pages/api/skills/live.ts`
- `pages/api/skills/trajectory.ts`
- `pages/api/skills/disruption.ts`

These match the endpoints your UI already fetches:
- `/api/skills/live?region=NL|EU|US`
- `/api/skills/trajectory?months=36&region=...` (months param ignored in mock)
- `/api/skills/disruption?region=...`

No environment variables needed.
