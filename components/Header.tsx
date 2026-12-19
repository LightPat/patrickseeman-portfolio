export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-white/80 backdrop-blur sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-semibold text-lg tracking-tight">
          Patrick Seeman
        </a>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-neutral-600">
          <a href="#work" className="hover:text-neutral-900">Work</a>
          <a href="#experience" className="hover:text-neutral-900">Experience</a>
          <a href="#skills" className="hover:text-neutral-900">Skills</a>
          <a href="#projects" className="hover:text-neutral-900">Projects</a>
          <a
            href="/Patrick-Seeman-Resume.pdf"
            className="text-accent font-medium hover:underline"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
