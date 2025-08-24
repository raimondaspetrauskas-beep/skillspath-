import type { NextApiRequest, NextApiResponse } from "next";

const months = ["Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb"];
const series = months.map((m, i) => ({ month: m, index: 48 + i * 1.2 }));

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({ ok: true, data: series });
}
