export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-4 md:px-8 mt-12 mb-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-slate-600">
        <div>© {new Date().getFullYear()} SkillsPath</div>
        <div className="flex items-center gap-4">
          <a href="/privacy" className="hover:underline">Privacy</a>
          <a href="mailto:hello@skillspath.app" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  );
}
