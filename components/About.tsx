import { pillars } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="w-full border-y border-line bg-ink-2/50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex items-center gap-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
            01 / Strategic Philosophy
          </span>
          <span className="h-px w-12 bg-line" />
          <span className="text-[11px] uppercase tracking-wider text-muted">
            Core Ethos &amp; Approach
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-ink-2 p-8 shadow-xl lg:p-10">
              <span className="material-symbols-outlined absolute -left-2 -top-2 select-none text-7xl text-amber/20">
                format_quote
              </span>
              <blockquote className="relative pt-6 font-display text-xl font-semibold leading-snug text-paper lg:text-2xl">
                &ldquo;I believe social media should do more than keep a
                brand active online. It should build trust, strengthen
                relationships, and support business growth.&rdquo;
              </blockquote>
              <div className="mt-8 flex items-center gap-4 border-t border-line pt-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber font-display text-sm font-bold text-amber-dark">
                  SER
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-paper">
                    Simeon Emmanuella Racheal
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-muted">
                    Strategist &amp; Community Architect
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold text-paper lg:text-4xl">
              Bridging Creative Culture with Hard Analytical Execution
            </h2>
            <div className="space-y-4 text-base leading-relaxed text-muted">
              <p>
                With over four years of hands-on experience in social media
                management, I help brands build a strong and consistent
                online presence through strategy, content, and community.
                Over the years, I&rsquo;ve worked with businesses across
                beauty, real estate, creative services, media, technology,
                agencies, and community-driven organisations.
              </p>
              <p>
                My experience spans social media strategy, content creation,
                community management, paid advertising, analytics, and brand
                positioning, helping businesses communicate their value,
                connect with the right audience, and achieve measurable
                results.
              </p>
              <p className="font-medium text-paper">
                My focus is on creating practical strategies, meaningful
                content, and sustainable systems that help brands stay
                consistent, stand out, and grow with purpose.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-line bg-ink p-5 transition-all hover:border-amber/40"
                >
                  <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-amber/15 text-amber">
                    <span className="material-symbols-outlined text-base">
                      {pillar.icon}
                    </span>
                  </div>
                  <h3 className="mb-1 font-display text-sm font-bold text-paper">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
