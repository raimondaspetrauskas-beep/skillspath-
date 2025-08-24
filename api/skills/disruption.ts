import type { NextApiRequest, NextApiResponse } from "next";
import { kv } from "@vercel/kv";

function computeIndex(rows: Array<Record<string, number | string>>) {
  const keys = ["python", "excel", "sql", "genai", "figma", "customer_success", "cybersecurity"];
  const out: { month: string; index: number }[] = [];
  for (let i = 1; i < rows.length; i++) {
    const prev = rows[i - 1] as any;
    const cur = rows[i] as any;
    let sum = 0;
    let n = 0;
    for (const k of keys) {
      if (typeof prev[k] === "number" && typeof cur[k] === "number") {
        sum += Math.abs((cur[k] as number) - (prev[k] as number));
        n++;
      }
    }
    const idx = 48 + (sum / Math.max(1, n)) * 2;
    out.push({ month: String(cur.date ?? `t${i}`), index: Math.round(idx * 10) / 10 });
  }
  return out;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const region = (req.query.region as string) || "NL";
  try {
    // IMPORTANT: no generic here — fetch and coerce to string[]
    const raw = (await kv.zrange(`skills:dates:${region}`, 0, -1)) as unknown;
    const dates = (Array.isArray(raw) ? raw : []) as string[];

    if (dates.length >= 3) {
      const series: any[] = [];
      for (const d of dates.slice(-12)) {
        const snap = await kv.get<{ data: Array<{ key?: string; skill?: string; pct: number }> }>(
          `skills:snap:${region}:${d}`
        );
        const row: any = { date: d };
        snap?.data?.forEach((r) => {
          const key = (r.key || r.skill || "").toString().toLowerCase();
          row[key] = r.pct;
        });
        series.push(row);
      }
      return res.status(200).json({ ok: true, data: computeIndex(series) });
    }
  } catch {
    // fall through to fallback
  }

  // Fallback synthetic series
  const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb"];
  return res.status(200).json({ ok: true, data: months.map((m, i) => ({ month: m, index: 48 + i * 1.2 })) });
}
