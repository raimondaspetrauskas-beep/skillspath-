import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  try {
    const { email, source, note } = req.body || {};
    if (typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ ok: false, error: "Invalid email" });
    }

    const payload = {
      email,
      source: source || "site",
      note: note || "",
      ts: new Date().toISOString(),
      ip: req.headers["x-forwarded-for"] || req.socket.remoteAddress || "",
      ua: req.headers["user-agent"] || "",
    };

    const hook = process.env.SUBSCRIBE_WEBHOOK_URL;
    const secret = process.env.SUBSCRIBE_WEBHOOK_SECRET;

    if (hook) {
      const r = await fetch(hook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(secret ? { "X-Subscribe-Secret": secret } : {}),
        },
        body: JSON.stringify(payload),
      });
      // ignore non-2xx but log
      if (!r.ok) {
        console.warn("subscribe webhook non-200:", r.status, await r.text().catch(() => ""));
      }
    } else {
      console.log("[subscribe] no webhook configured; captured:", payload);
    }

    return res.status(200).json({ ok: true });
  } catch (err: any) {
    console.error("subscribe error", err);
    return res.status(500).json({ ok: false, error: "Internal error" });
  }
}
