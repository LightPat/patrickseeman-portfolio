const groups = [
  {
    title: "Clinical AI & NLP",
    items: [
      "Natural Language Processing (NLP)",
      "Optical Character Recognition (OCR)",
      "LLM-assisted workflows",
      "Clinical text extraction",
      "Staging & case-finding pipelines",
    ],
  },
  {
    title: "Data & Infrastructure",
    items: [
      "Python",
      "SQL",
      "Snowflake",
      "Enterprise Data Vault (EDV)",
      "Data pipelines",
      "Reusable Python packages",
      "Epic/Clarity",
    ],
  },
  {
    title: "Production & Tooling",
    items: ["FastAPI", "REST APIs", "Git/GitHub", "Linux CLI", "TensorFlow"],
  },
  {
    title: "Secondary",
    items: ["Solidity", "Foundry", "Smart contract development", "Unity/C#"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-4xl mx-auto px-6 py-16 border-t border-neutral-200">
      <h2 className="text-2xl font-semibold tracking-tight">Skills & Systems</h2>

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        {groups.map((g) => (
          <div key={g.title}>
            <h3 className="font-medium">{g.title}</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
