import { metrics } from "@/lib/data";

function MetricVisual({ metric }: { metric: (typeof metrics)[number] }) {
  switch (metric.kind) {
    case "sparkline":
      return (
        <div className="mt-8 pt-4">
          <svg className="h-10 w-full text-amber" fill="none" viewBox="0 0 200 40">
            <path
              d="M0 35 Q 30 32, 60 22 T 120 18 T 170 8 L 200 4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2.5"
            />
            <path
              d="M0 35 Q 30 32, 60 22 T 120 18 T 170 8 L 200 4 L 200 40 L 0 40 Z"
              fill="currentColor"
              fillOpacity="0.15"
            />
          </svg>
        </div>
      );
    case "ring":
      return (
        <div className="mt-8 flex items-center gap-4 pt-4">
          <svg className="h-10 w-10 text-amber" viewBox="0 0 36 36">
            <path
              className="text-ink-3"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeDasharray="85, 100"
              strokeLinecap="round"
              strokeWidth="3.5"
            />
          </svg>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            {metric.ringLabel}
          </span>
        </div>
      );
    case "progress":
      return (
        <div className="mt-8 pt-4">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-3">
            <div
              className="h-full bg-amber"
              style={{ width: `${metric.progress}%` }}
            />
          </div>
        </div>
      );
    case "text-pair":
      return (
        <div className="mt-8 flex items-center justify-between pt-4 text-xs text-muted">
          <span>{metric.left}</span>
          <span className="font-bold text-amber">{metric.right}</span>
        </div>
      );
    case "pulse":
      return (
        <div className="mt-8 flex items-center gap-2 pt-4">
          <span className="h-2 w-2 animate-pulse rounded-full bg-amber" />
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            {metric.pulseLabel}
          </span>
        </div>
      );
  }
}

export default function ResultsProof() {
  return (
    <section
      id="proof"
      className="w-full border-y border-line bg-ink-2/60 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
                05 / Performance Proof
              </span>
              <span className="h-px w-12 bg-line" />
              <span className="text-[11px] uppercase tracking-wider text-muted">
                Measurable Commercial Lift
              </span>
            </div>
            <h2 className="font-display text-3xl font-extrabold text-paper lg:text-4xl">
              Results &amp; Proven Business Impact
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Measurable commercial transformation delivered by substituting
            algorithmic guesswork with strict content frameworks.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.title}
              className="flex flex-col justify-between rounded-2xl border border-line bg-ink p-8 transition-all hover:border-amber/40"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
                    {metric.label}
                  </span>
                  <span className="material-symbols-outlined text-amber">
                    {metric.icon}
                  </span>
                </div>
                <div className="mb-1 font-display text-3xl font-extrabold text-paper">
                  {metric.value}
                </div>
                <h3 className="mb-2 font-display text-base font-semibold text-paper">
                  {metric.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted">
                  {metric.description}
                </p>
              </div>
              <MetricVisual metric={metric} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
