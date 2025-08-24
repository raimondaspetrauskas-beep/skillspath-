// pages/privacy.tsx
import Head from "next/head";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy — SkillsPath</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="mt-3 text-slate-700">
          We collect minimal analytics to improve the product (Plausible; no cookies, no personal data).
        </p>
        <h2 className="text-xl font-semibold mt-6">What we collect</h2>
        <ul className="list-disc pl-6 text-slate-700">
          <li>Aggregate usage stats (page views, referrers, device). No IPs stored.</li>
          <li>Voluntary messages you type into the product.</li>
        </ul>
        <h2 className="text-xl font-semibold mt-6">Data retention</h2>
        <p className="text-slate-700">
          We retain anonymized analytics for up to 24 months. If you contact us by email, we keep your message as long as needed to respond.
        </p>
        <h2 className="text-xl font-semibold mt-6">Contact</h2>
        <p className="text-slate-700">
          Questions? Email <a className="underline" href="mailto:hello@skillspath.app">hello@skillspath.app</a>.
        </p>
      </main>
    </>
  );
}
