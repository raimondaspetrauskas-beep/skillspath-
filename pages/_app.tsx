import type { AppProps } from "next/app";
import Head from "next/head";
import "../app/globals.css";
import Analytics from "@/components/Analytics";

export default function MyApp({ Component, pageProps }: AppProps) {
  const title = "SkillsPath — find your next step";
  const description = "A conversational guide that maps your skills to live job demand and vetted learning paths.";
  const url = "https://www.skillspath.app";
  const image = url + "/apple-touch-icon.png";

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
      </Head>
      <Analytics />
      <Component {...pageProps} />
    </>
  );
}
