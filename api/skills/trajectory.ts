import type { NextApiRequest, NextApiResponse } from "next";
import { kv } from "@vercel/kv";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const region = (req.query.region as string) || "NL";
  try {
    // NOTE: @vercel/kv v2 types expect an array generic. Use <string[]> (not <string>).
    const dates = (await kv.zrange<string[]>(`skills:dates:${region}`, 0, -1)) ?? [];
    if (dates.length >= 2) {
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
      return res.status(200).json({ ok: true, data: series });
    }
  } catch {}

  // Fallback synthetic series
  const series = [
    { year: 2021, python: 22, excel: 35, sql: 27, genai: 2 },
    { year: 2022, python: 25, excel: 34, sql: 29, genai: 4 },
    { year: 2023, python: 28, excel: 33, sql: 30, genai: 8 },
    { year: 2024, python: 31, excel: 31, sql: 31, genai: 13 },
    { year: 2025, python: 34, excel: 29, sql: 32, genai: 19 },
  ];
  return res.status(200).json({ ok: true, data: series });
}
