import type { NextApiRequest, NextApiResponse } from "next";
import { kv } from "@vercel/kv";

function computeIndex(rows: any[]) {
  const keys = ["python","excel","sql","genai","figma","customer_success","cybersecurity"];
  const out: { month: string; index: number }[] = [];
  for (let i = 1; i < rows.length; i++) {
    const prev = rows[i - 1];
    const cur = rows[i];
    let sum = 0;
    let n = 0;
    keys.forEach((k) => {
      if (typeof prev[k] === "number" && typeof cur[k] === "number") {
        sum += Math.abs(cur[k] - prev[k]);
        n++;
      }
    });
    const idx = 48 + (sum / Math.max(1, n)) * 2;
    out.push({ month: (cur.date as string) || `t${i}`, index: Math.round(idx * 10) / 10 });
  }
  return out;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const region = (req.query.region as string) || "NL";
  try {
    // NOTE: @vercel/kv v2 types expect an array generic. Use <string[]> (not <string>).
    const dates = (await kv.zrange<string[]>(`skills:dates:${region}`, 0, -1)) ?? [];
    if (dates.length >= 3) {
      const series: any[] = [];
      for (const d of dates.slice(-12)) {
        const snap = await kv.get<{ data: any[] }>(`skills:snap:${region}:${d}`);
        const row: any = { date: d };
        snap?.data?.forEach((r: any) => {
          const key = (r.key || r.skill || "").toString().toLowerCase();
          row[key] = r.pct;
        });
        series.push(row);
      }
      const idx = computeIndex(series);
      return res.status(200).json({ ok: true, data: idx });
    }
  } catch {}

  // Fallback synthetic series
  const months = ["Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb"];
  const series = months.map((m, i) => ({ month: m, index: 48 + i * 1.2 }));
  return res.status(200).json({ ok: true, data: series });
}
