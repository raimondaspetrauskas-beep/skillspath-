// pages/sitemap.xml.ts
import type { GetServerSideProps } from "next";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.skillspath.app";

function xml(urls: string[]) {
  const lastmod = new Date().toISOString();
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `<url>
  <loc>${u}</loc>
  <lastmod>${lastmod}</lastmod>
  <changefreq>weekly</changefreq>
  <priority>${u === SITE ? "1.0" : "0.7"}</priority>
</url>`
  )
  .join("\n")}
</urlset>`;
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const urls = [SITE, `${SITE}/privacy`];
  res.setHeader("Content-Type", "application/xml");
  res.write(xml(urls));
  res.end();
  return { props: {} };
};

export default function SiteMap() {
  return null;
}
