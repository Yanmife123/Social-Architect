import Image from "next/image";
import { heroStats } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-7xl overflow-hidden px-6 pb-20 pt-16 lg:px-10 lg:pb-32 lg:pt-24">
      <div className="pointer-events-none absolute left-1/4 top-10 -z-10 h-96 w-96 rounded-full bg-amber/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-10 -z-10 h-96 w-96 rounded-full bg-amber/5 blur-3xl" />

      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-7 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-amber">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
            Open to full-time &amp; contract roles
          </span>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-paper sm:text-5xl lg:text-6xl">
            Turning Content Into{" "}
            <span className="font-serif italic text-amber">Community,</span>{" "}
            And Attention Into Measurable Growth.
          </h1>

          <p className="max-w-2xl text-base font-normal leading-relaxed text-muted sm:text-lg">
            <strong className="font-semibold text-paper">
              Simeon Emmanuella Racheal
            </strong>{" "}
            — Social Media Strategist, Content Marketing Specialist &amp;
            Community Manager with 4+ years steering high-impact campaigns
            across beauty, real estate, creative services, media, tech, and
            community-driven brands.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#featured-work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber px-7 py-3.5 text-sm font-bold text-amber-dark shadow-xl shadow-amber/25 transition-all duration-300 hover:scale-[1.02] hover:bg-amber/90"
            >
              <span>Explore Client Projects</span>
              <span className="material-symbols-outlined text-base">
                arrow_forward
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-ink-2 px-7 py-3.5 text-sm font-semibold text-paper transition-all duration-300 hover:border-amber/40 hover:bg-ink-3"
            >
              <span>Book Strategy Call</span>
              <span className="material-symbols-outlined text-base text-amber">
                calendar_today
              </span>
            </a>
          </div>

          <div className="grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-line bg-ink-2 p-4"
              >
                <div className="font-display text-2xl font-extrabold text-paper lg:text-3xl">
                  {stat.value}
                  <span className="text-amber">{stat.suffix}</span>
                </div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center lg:col-span-5">
          <div className="glow-amber relative w-full max-w-[430px] rounded-3xl border border-line bg-ink-2 p-3 shadow-2xl">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-ink-3">
              <Image
                src="/pics1.jpeg"
                alt="Simeon Emmanuella Racheal - Professional Portrait"
                fill
                priority
                sizes="(min-width: 1024px) 430px, 100vw"
                className="object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-display text-sm font-bold text-paper">
                    Simeon Emmanuella Racheal
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber">
                    Content &amp; Community Strategist
                  </span>
                </div>
                <span className="rounded-full border border-line bg-ink/80 px-2.5 py-1 font-display text-[10px] font-bold uppercase text-paper backdrop-blur-md">
                  SER.
                </span>
              </div>
            </div>

            <div className="absolute -left-3 -top-3 flex items-center gap-3 rounded-2xl border border-line bg-ink-2/95 p-3 shadow-xl backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber/15 text-amber">
                <span className="material-symbols-outlined text-lg">
                  workspace_premium
                </span>
              </div>
              <div>
                <p className="font-display text-xs font-bold text-paper">
                  4+ Years Experience
                </p>
                <p className="text-[10px] text-muted">Editorial &amp; Growth</p>
              </div>
            </div>

            <div className="absolute -bottom-3 -right-3 flex items-center gap-3 rounded-2xl border border-line bg-ink-2/95 p-3 shadow-xl backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber font-bold text-amber-dark">
                <span className="material-symbols-outlined text-lg">
                  trending_up
                </span>
              </div>
              <div>
                <p className="font-display text-xs font-bold text-paper">
                  100% Measurable ROI
                </p>
                <p className="text-[10px] text-muted">Zero Vanity Metrics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
