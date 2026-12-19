const roles = [
  {
    title: "Research Data Scientist I",
    org: "Cleveland Clinic",
    location: "Cleveland, OH",
    dates: "Feb 2026 – Present",
    bullets: [
      "Built reusable Python database modules and data-delivery packages used by the team; created scripts that turn registry specifications and data-collection forms into Excel crosswalks linking source data to EPIC EHR records.",
      "Developed a cohort-builder proof of concept (UMLS + OPTIME) to identify procedure cohorts (e.g., CABG) and data-delivery modules that translate variable lists into SQL for STS Adult Cardiac Surgery and new registry versions.",
      "Contributed the cancer-staging NLP component (parsing from pathology notes) to the Cancer Data Foundry project; supported Snowflake/EDV data requests and centralized registry documentation.",
      "Partnered on reporting automation and IRB variable-list alignment; mentored interns and new hires.",
    ],
  },
  {
    title: "Data Scientist I (promoted from ML Intern → Associate Data Scientist)",
    org: "Cleveland Clinic",
    location: "Cleveland, OH",
    dates: "May 2021 – Feb 2025",
    bullets: [
      "Designed and operated production clinical NLP and OCR pipelines that extract structured data from pathology reports.",
      "Delivered the rules-based Case Finding Automation (97.4% abstractable classification across 125,000 reports; 92.2% site/primary association vs EPIC).",
      "Shipped the Python Chair Level Scheduling Automation application that automated clinical scheduling at Taussig Cancer Institute; maintained and optimized data pipelines and documentation migration tooling.",
    ],
  },
  {
    title: "Lead Developer",
    org: "GridLock Games",
    location: "Remote",
    dates: "Mar 2023 – Nov 2025",
    bullets: [
      "Led agile delivery of a cross-platform Unity/C# MMORPG.",
      "Designed REST APIs for accounts and progression and built internal tools—production API and tooling experience transferable to agentic systems.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-4xl mx-auto px-6 py-16 border-t border-neutral-200">
      <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>

      <div className="mt-8 space-y-10">
        {roles.map((role) => (
          <div key={role.title} className="relative pl-6 border-l border-neutral-200">
            <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-accent" />
            <h3 className="font-semibold">{role.title}</h3>
            <p className="text-sm text-neutral-600">
              {role.org} · {role.location} · {role.dates}
            </p>
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-neutral-800 list-disc list-inside">
              {role.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
