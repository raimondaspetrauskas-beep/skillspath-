import type { NextApiRequest, NextApiResponse } from "next";
import { kv } from "@vercel/kv";

async function fetchLive(region: string) {
  const url = new URL(`${process.env.NEXT_PUBLIC_SITE_URL || ""}/api/skills/live`);
  url.searchParams.set("region", region);
  const r = await fetch(url.toString());
  const j = await r.json();
  return j?.data || [];
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const secret = process.env.CRON_SECRET || "";
  if (!secret || req.query.secret !== secret) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }
  const regions = ["NL","EU","US"];
  const date = new Date().toISOString().slice(0,10);

  try {
    for (const region of regions) {
      const data = await fetchLive(region);
      if (!Array.isArray(data) || data.length === 0) continue;
      await kv.set(`skills:snap:${region}:${date}`, { data, ts: new Date().toISOString() });
      await kv.zadd(`skills:dates:${region}`, { score: Date.now(), member: date });
      // refresh the "live" cache too
      await kv.set(`skills:live:${region}`, { data, ts: new Date().toISOString() }, { ex: 60 * 60 });
    }
    return res.status(200).json({ ok: true, date, regions });
  } catch (e: any) {
    return res.status(500).json({ ok: false, error: e?.message || "error" });
  }
}
