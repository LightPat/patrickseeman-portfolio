export default function SecondaryProjects() {
  return (
    <section id="projects" className="max-w-4xl mx-auto px-6 py-16 border-t border-neutral-200">
      <h2 className="text-2xl font-semibold tracking-tight">Secondary Projects</h2>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <article className="rounded-xl border border-neutral-200 bg-white p-6">
          <h3 className="font-semibold">Web3 work</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            Full-stack on-chain systems including Fragbox (CS2 Faceit prediction market with USDC escrow) and an overcollateralized stablecoin protocol (Chainlink oracles, health-factor logic, Foundry tests).
          </p>
          <a
            href="https://web3.patrickseeman.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 font-medium text-accent hover:underline"
          >
            Explore web3.patrickseeman.com →
          </a>
        </article>

        <article className="rounded-xl border border-neutral-200 bg-white p-6">
          <h3 className="font-semibold">GridLock Games</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700">
            Lead developer on a cross-platform Unity/C# MMORPG; designed REST APIs for accounts and progression and built internal tooling.
          </p>
        </article>
      </div>
    </section>
  );
}
