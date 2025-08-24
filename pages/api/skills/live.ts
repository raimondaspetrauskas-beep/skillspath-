import type { NextApiRequest, NextApiResponse } from "next";
import { aggregateSkillCounts, toSharePercentages } from "@/lib/skills-extract";
import { SKILL_LABELS, SkillKey } from "@/lib/skills-taxonomy";
import { kv } from "@vercel/kv";

type OutRow = { skill: string; key?: string; pct: number };

const FALLBACK: OutRow[] = [
  { skill: "Python", pct: 34 },
  { skill: "Excel", pct: 28 },
  { skill: "SQL", pct: 26 },
  { skill: "GenAI", pct: 19 },
  { skill: "Figma", pct: 11 },
  { skill: "Customer Success", pct: 15 },
  { skill: "Cybersecurity", pct: 17 },
];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const region = (req.query.region as string) || "NL";
  const cacheKey = `skills:live:${region}`;

  try {
    // If we have a cached snapshot in KV, return it
    const cached = await kv.get<{ data: OutRow[]; ts: string }>(cacheKey);
    if (cached?.data) {
      return res.status(200).json({ ok: true, data: cached.data, cached: true, ts: cached.ts });
    }
  } catch {}

  try {
    const appId = process.env.ADZUNA_APP_ID;
    const appKey = process.env.ADZUNA_APP_KEY;
    if (!appId || !appKey) {
      // No credentials → fallback
      return res.status(200).json({ ok: true, data: FALLBACK, cached: false, ts: new Date().toISOString() });
    }

    const cc = region === "US" ? "us" : region === "EU" ? "nl" : region.toLowerCase(); // pick an endpoint; default to nl
    const base = `https://api.adzuna.com/v1/api/jobs/${cc}/search`;
    const params = `?app_id=${appId}&app_key=${appKey}&results_per_page=50&content-type=application/json&max_days_old=7`;

    // Pull a few pages to get a decent sample
    const pages = [1, 2, 3];
    const texts: string[] = [];
    for (const p of pages) {
      const r = await fetch(`${base}/${p}${params}`);
      if (!r.ok) continue;
      const j = await r.json();
      if (Array.isArray(j?.results)) {
        for (const it of j.results) {
          const t = `${it?.title || ""}\n${it?.description || ""}`;
          if (t.trim().length) texts.push(t);
        }
      }
      // modest limit
      if (texts.length > 300) break;
    }

    const agg = aggregateSkillCounts(texts);
    const data = toSharePercentages(agg, Math.max(1, texts.length));

    // Cache for ~30 minutes
    try { await kv.set(cacheKey, { data, ts: new Date().toISOString() }, { ex: 60 * 30 }); } catch {}

    return res.status(200).json({ ok: true, data, cached: false, ts: new Date().toISOString(), sample: texts.length });
  } catch (e: any) {
    console.error("live endpoint error", e?.message || e);
    return res.status(200).json({ ok: true, data: FALLBACK, cached: false, ts: new Date().toISOString(), fallback: true });
  }
}
