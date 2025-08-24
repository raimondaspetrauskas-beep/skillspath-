import Head from "next/head";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Custom404() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center p-8">
      <Head>
        <title>Page Not Found — SkillsPath</title>
        <meta name="robots" content="noindex" />
      </Head>
      <div className="max-w-xl w-full text-center rounded-2xl border bg-white p-8 shadow-sm">
        <div className="text-5xl font-extrabold tracking-tight">404</div>
        <p className="mt-2 text-slate-600">Sorry, we couldn’t find that page.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link href="/" className="inline-block">
            <Button>Go Home</Button>
          </Link>
          <a href="mailto:hello@skillspath.app" className="inline-block">
            <Button variant="outline">Contact support</Button>
          </a>
        </div>
      </div>
    </main>
  );
}
