import type { NextApiRequest, NextApiResponse } from "next";

const series = [
  { year: 2021, python: 22, excel: 35, sql: 27, genai: 2 },
  { year: 2022, python: 25, excel: 34, sql: 29, genai: 4 },
  { year: 2023, python: 28, excel: 33, sql: 30, genai: 8 },
  { year: 2024, python: 31, excel: 31, sql: 31, genai: 13 },
  { year: 2025, python: 34, excel: 29, sql: 32, genai: 19 },
];

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({ ok: true, data: series });
}
