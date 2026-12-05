import Image from "next/image";
import { caseStudies } from "@/lib/data";
import ViewportReveal from "@/components/ViewportReveal";

export default function FeaturedWork() {
  return (
    <section id="featured-work" className="border-y border-line bg-surface py-16 lg:py-24">
      <div className="wrap">
        <p className="kicker mb-3">Portfolio</p>
        <h2 className="section-title mb-8 lg:mb-12">Selected work</h2>

        <ViewportReveal className="grid gap-6 md:grid-cols-3">
          {caseStudies.map((study) => {
            const artifacts = study.items ?? study.slides ?? study.brands ?? [];

            return (
              <article key={study.title} className="project-card scroll-reveal self-start overflow-hidden rounded-2xl border border-line">
                <div data-display-reveal="project-image-settle" className="project-cover relative aspect-[5/4] overflow-hidden">
                  <Image
                    src={study.cover}
                    alt={study.coverAlt}
                    fill
                    sizes="(min-width: 1200px) 370px, (min-width: 768px) 32vw, 90vw"
                    className="object-contain"
                  />
                </div>
                <div className="p-5 lg:p-6">
                  <p className="kicker mb-2">{study.category}</p>
                  <h3 className="font-display text-2xl leading-tight tracking-tight">{study.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{study.summary}</p>
                  {study.highlight && (
                    <p className="mt-3 text-sm font-semibold text-accent">{study.highlight}</p>
                  )}

                  <details className="case-study group mt-5 border-t border-line pt-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-accent [&::-webkit-details-marker]:hidden">
                      <span>
                        <span className="group-open:hidden">View case study</span>
                        <span className="hidden group-open:inline">Close case study</span>
                        <span className="sr-only"> for {study.title}</span>
                      </span>
                      <span aria-hidden="true" className="transition-transform group-open:rotate-45">+</span>
                    </summary>

                    <ul aria-label="Project focus" className="mt-4 flex flex-wrap gap-2">
                      {study.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-tint px-3 py-1 text-xs text-muted">{tag}</li>
                      ))}
                    </ul>

                    <div className="mt-5 space-y-6">
                      {artifacts.map((artifact) => (
                        <div key={artifact.title}>
                          <a
                            href={artifact.image}
                            target="_blank"
                            rel="noopener"
                            aria-label={`Open ${artifact.title} image in a new tab`}
                            className="relative block aspect-square overflow-hidden rounded-lg bg-tint"
                            style={"bg" in artifact && typeof artifact.bg === "string" ? { backgroundColor: artifact.bg } : undefined}
                          >
                            <Image src={artifact.image} alt={artifact.title} fill sizes="(min-width: 768px) 30vw, 85vw" className="object-contain" />
                          </a>
                          <h4 className="mt-2 font-semibold">{artifact.title}</h4>
                          <p className="mt-1 text-sm text-muted">{artifact.description}</p>
                        </div>
                      ))}
                    </div>
                  </details>
                </div>
              </article>
            );
          })}
        </ViewportReveal>
      </div>
    </section>
  );
}
