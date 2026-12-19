type Props = {
  title: string;
  subtitle: string;
  problem?: string;
  built?: string;
  results?: string[];
  impact?: string;
  stack: string;
  compact?: boolean;
};

export default function CaseStudyCard({
  title,
  subtitle,
  problem,
  built,
  results,
  impact,
  stack,
  compact = false,
}: Props) {
  return (
    <article
      className={`rounded-xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow transition-shadow ${
        compact ? "bg-neutral-50/60" : ""
      }`}
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>

      <div className="mt-4 space-y-4 text-sm leading-relaxed text-neutral-800">
        {problem && (
          <div>
            <span className="font-medium text-neutral-900">Problem. </span>
            {problem}
          </div>
        )}
        {built && (
          <div>
            <span className="font-medium text-neutral-900">What I built. </span>
            {built}
          </div>
        )}
        {results && results.length > 0 && (
          <div>
            <span className="font-medium text-neutral-900">Results. </span>
            <ul className="mt-1.5 list-disc list-inside space-y-1.5">
              {results.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        )}
        {impact && (
          <div>
            <span className="font-medium text-neutral-900">Impact. </span>
            {impact}
          </div>
        )}
      </div>

      <p className="mt-5 text-xs text-neutral-500 border-t border-neutral-100 pt-3">
        <span className="font-medium">Stack. </span>
        {stack}
      </p>
    </article>
  );
}
