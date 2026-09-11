import { education } from "@/lib/data";

export default function Education() {
  return (
    <section className="w-full border-y border-line bg-ink-2/30 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
                07 / Background
              </span>
              <span className="h-px w-12 bg-line" />
            </div>
            <h2 className="font-display text-3xl font-bold text-paper">
              Academic &amp; Behavioral Foundations
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              A sociological background provides the rigorous human
              behavioral foundation behind high-converting community building
              and audience empathy.
            </p>
            <div className="pt-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-3.5 py-1.5 text-xs">
                <span className="h-2 w-2 rounded-full bg-amber" />
                <span className="font-semibold text-paper">English:</span>
                <span className="text-muted">
                  Full Professional Proficiency
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-line bg-ink-2 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber">
                    {education.degree.label}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-paper">
                    {education.degree.school}
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    {education.degree.detail}
                  </p>
                </div>
                <span className="whitespace-nowrap rounded-full border border-line bg-ink-3 px-3 py-1 text-[11px] font-semibold text-muted">
                  {education.degree.years}
                </span>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-line bg-ink-2 p-6">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Foundational Schooling
              </span>
              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
                {education.foundation.map((school) => (
                  <div
                    key={school.school}
                    className="rounded-xl border border-line bg-ink p-3"
                  >
                    <div className="font-display text-xs font-bold text-paper">
                      {school.school}
                    </div>
                    <div className="mt-0.5 text-[10px] text-muted">
                      {school.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
