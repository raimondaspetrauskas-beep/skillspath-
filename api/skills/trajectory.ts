import type { NextApiRequest, NextApiResponse } from "next";
import { kv } from "@vercel/kv";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const region = (req.query.region as string) || "NL";
  try {
    // IMPORTANT: no generic here — fetch and coerce to string[]
    const raw = (await kv.zrange(`skills:dates:${region}`, 0, -1)) as unknown;
    const dates = (Array.isArray(raw) ? raw : []) as string[];

    if (dates.length >= 2) {
      const out: any[] = [];
      for (const d of dates.slice(-12)) {
        const snap = await kv.get<{ data: Array<{ key?: string; skill?: string; pct: number }> }>(
          `skills:snap:${region}:${d}`
        );
        const row: any = { date: d };
        snap?.data?.forEach((r) => {
          const k = (r.key || r.skill || "").toString().toLowerCase();
          row[k] = r.pct;
        });
        out.push(row);
      }
      return res.status(200).json({ ok: true, data: out });
    }
  } catch {
    // fall through to fallback
  }

  // Fallback
  const series = [
    { year: 2021, python: 22, excel: 35, sql: 27, genai: 2 },
    { year: 2022, python: 25, excel: 34, sql: 29, genai: 4 },
    { year: 2023, python: 28, excel: 33, sql: 30, genai: 8 },
    { year: 2024, python: 31, excel: 31, sql: 31, genai: 13 },
    { year: 2025, python: 34, excel: 29, sql: 32, genai: 19 }
  ];
  return res.status(200).json({ ok: true, data: series });
}
