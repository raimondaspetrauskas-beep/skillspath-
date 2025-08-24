import type { NextApiRequest, NextApiResponse } from "next";

const base = [
  { skill: "Python", pct: 34 },
  { skill: "Excel", pct: 28 },
  { skill: "SQL", pct: 26 },
  { skill: "GenAI", pct: 19 },
  { skill: "Figma", pct: 11 },
  { skill: "Customer Success", pct: 15 },
  { skill: "Cybersecurity", pct: 17 },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { region = "NL" } = req.query;
  // tiny variation by region for demo
  const data = base.map((row) => {
    let bump = 0;
    if (region === "EU") bump = 1;
    if (region === "US") bump = 2;
    return { ...row, pct: Math.max(5, row.pct + bump) };
  });
  res.status(200).json({ ok: true, data });
}
