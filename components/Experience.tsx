import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mb-16 max-w-2xl">
        <div className="mb-3 flex items-center gap-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
            04 / Trajectory
          </span>
          <span className="h-px w-12 bg-line" />
          <span className="text-[11px] uppercase tracking-wider text-muted">
            Chronological Milestones
          </span>
        </div>
        <h2 className="font-display text-3xl font-extrabold text-paper lg:text-4xl">
          Proven Roles &amp; Agency Milestones
        </h2>
        <p className="mt-2 text-sm text-muted">
          A four-year continuum of driving brand awareness, audience
          engagement, and conversion systems across varied market verticals.
        </p>
      </div>

      <div className="relative space-y-6">
        <div className="absolute bottom-6 left-[180px] top-6 hidden w-px bg-line md:block" />

        {experience.map((job) => (
          <div key={job.company} className="group relative items-start gap-12 md:flex">
            <div className="mb-2 shrink-0 pt-2 text-left md:mb-0 md:w-[180px] md:text-right">
              <span
                className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                  job.current
                    ? "border-amber/30 bg-amber/20 text-amber"
                    : "border-line bg-ink-3 text-muted"
                }`}
              >
                {job.date}
              </span>
            </div>

            <div
              className={`z-10 mt-3 hidden shrink-0 items-center justify-center rounded-full ring-4 ring-ink-2 md:flex ${
                job.current
                  ? "h-4 w-4 bg-amber shadow-lg shadow-amber/50"
                  : "mt-3.5 h-3 w-3 bg-muted"
              }`}
            />

            <div
              className={`flex-1 rounded-2xl border border-line bg-ink-2 p-7 shadow-md transition-all ${
                job.current
                  ? "group-hover:border-amber/50"
                  : "group-hover:border-amber/40"
              }`}
            >
              <div className="mb-2 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <h3 className="font-display text-lg font-bold text-paper">
                  {job.company}
                </h3>
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${
                    job.current ? "text-amber" : "text-muted"
                  }`}
                >
                  {job.role}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {job.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-ink-3 px-2.5 py-1 text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
