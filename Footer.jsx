export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-slate-900 text-slate-400 py-8 mt-auto border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 text-center space-y-4">
        <p className="font-semibold text-slate-200">Wajeeha Butt — TechTide Intern</p>
        <div className="flex justify-center space-x-6 text-sm">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors">LinkedIn</a>
          <a href="mailto:alex@example.com" className="hover:text-indigo-400 transition-colors">Email</a>
        </div>
        <p className="text-xs">© 2026 All rights reserved.</p>
      </div>
    </footer>
  );
}