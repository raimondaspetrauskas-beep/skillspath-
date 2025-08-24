import Script from "next/script";

export default function Analytics() {
  return (
    <Script defer data-domain="skillspath.app" src="https://plausible.io/js/script.js" />
  );
}
