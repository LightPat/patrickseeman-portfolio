export default function Hero() {
  return (
    <section className="max-w-4xl mx-auto px-6 pt-16 pb-12">
      <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
        Patrick Seeman
      </h1>
      <p className="mt-2 text-lg text-neutral-600">
        Research Data Scientist · Clinical NLP, OCR & Production Data Pipelines
      </p>
      <p className="mt-1 text-sm text-neutral-500">Cleveland, OH</p>

      <p className="mt-6 max-w-2xl leading-relaxed text-neutral-800">
        I build and operate production systems that turn clinical text and images into structured, reusable data for research and registry operations. At Cleveland Clinic this includes rules-based NLP for case finding, OCR pipelines for pathology reports, reusable Python modules, cohort tools, and data-delivery packages over Epic and Snowflake/EDV. Secondary evidence of shipping complete production systems includes leading a cross-platform Unity/C# MMORPG (REST APIs for accounts and progression) and full-stack Web3 applications.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
        <a
          href="https://www.linkedin.com/in/patrick-seeman"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent font-medium hover:underline"
        >
          LinkedIn
        </a>
        <a
          href="/Patrick-Seeman-Resume.pdf"
          className="text-accent font-medium hover:underline"
        >
          Resume (PDF)
        </a>
        <a href="mailto:patseem189@gmail.com" className="text-neutral-600 hover:text-neutral-900">
          patseem189@gmail.com
        </a>
      </div>
    </section>
  );
}
