export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="max-w-4xl mx-auto px-6 py-8 text-sm text-neutral-600 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          © {new Date().getFullYear()} Patrick Seeman
        </div>
        <div className="flex gap-4">
          <a href="mailto:patseem189@gmail.com" className="hover:text-neutral-900">
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/patrick-seeman"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-900"
          >
            LinkedIn
          </a>
          <a
            href="https://web3.patrickseeman.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-900"
          >
            Web3
          </a>
          <a href="/Patrick-Seeman-Resume.pdf" className="hover:text-neutral-900">
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
