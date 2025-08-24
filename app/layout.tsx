export const metadata = { title: "SkillsPath", description: "Find your next step — guided by live skills" };
import "./globals.css";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="min-h-screen antialiased">{children}</body></html>);
}
