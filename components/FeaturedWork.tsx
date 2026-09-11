import Image from "next/image";
import { caseStudies } from "@/lib/data";

function CaseStudyHeader({
  label,
  title,
  subtitle,
  tags,
  highlight,
}: {
  label: string;
  title: string;
  subtitle: string;
  tags: string[];
  highlight?: string;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 border-b border-line pb-6 lg:flex-row lg:items-center">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
          {label}
        </span>
        <h3 className="mt-1 font-display text-2xl font-bold text-paper">
          {title}
        </h3>
        <p className="mt-1 text-xs text-muted">{subtitle}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-line bg-ink-3 px-3 py-1 text-[11px] text-muted"
          >
            {tag}
          </span>
        ))}
        {highlight && (
          <span className="rounded-full border border-amber/30 bg-amber/20 px-3 py-1 text-[11px] font-semibold text-amber">
            {highlight}
          </span>
        )}
      </div>
    </div>
  );
}

export default function FeaturedWork() {
  const [revamps, carousels, brands] = caseStudies;

  return (
    <section
      id="featured-work"
      className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
              02 / Portfolio Showcase
            </span>
            <span className="h-px w-12 bg-line" />
            <span className="text-[11px] uppercase tracking-wider text-muted">
              Actual Project Artifacts
            </span>
          </div>
          <h2 className="font-display text-3xl font-extrabold text-paper lg:text-4xl">
            Featured Projects &amp; Curated Work Done
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">
          A showcase of hands-on revamps, viral educational carousels, and
          brand positioning assets engineered to drive engagement and sales.
        </p>
      </div>

      {/* Case study 1: revamps */}
      <div className="mb-16 rounded-3xl border border-line bg-ink-2 p-6 shadow-xl lg:p-10">
        <CaseStudyHeader
          label={revamps.label}
          title={revamps.title}
          subtitle={revamps.subtitle!}
          tags={revamps.tags}
          highlight={revamps.highlight}
        />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {revamps.items!.map((item) => (
            <div key={item.title} className="group space-y-4">
              <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-3 shadow-lg transition-all group-hover:border-amber/50">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-line bg-ink/90 p-3 backdrop-blur-md">
                  <div>
                    <h4 className="font-display text-xs font-bold text-paper">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-muted">{item.note}</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase text-amber">
                    {item.badge}
                  </span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Case study 2: carousels */}
      <div className="mb-16 rounded-3xl border border-line bg-ink-2 p-6 shadow-xl lg:p-10">
        <CaseStudyHeader
          label={carousels.label}
          title={carousels.title}
          subtitle={carousels.subtitle!}
          tags={carousels.tags}
          highlight={carousels.highlight}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {carousels.slides!.map((slide) => (
            <div
              key={slide.title}
              className="space-y-3 rounded-2xl border border-line bg-ink p-3 transition-all hover:border-amber/40"
            >
              <div className="relative aspect-square overflow-hidden rounded-xl bg-ink-3">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="px-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber">
                  {slide.eyebrow}
                </span>
                <h4 className="mt-0.5 font-display text-xs font-bold text-paper">
                  {slide.title}
                </h4>
                <p className="mt-1 text-[11px] text-muted">
                  {slide.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Case study 3: brands */}
      <div className="rounded-3xl border border-line bg-ink-2 p-6 shadow-xl lg:p-10">
        <CaseStudyHeader
          label={brands.label}
          title={brands.title}
          subtitle={brands.subtitle!}
          tags={brands.tags}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {brands.brands!.map((brand) => (
            <div
              key={brand.title}
              className="flex flex-col justify-between space-y-3 rounded-2xl border border-line bg-ink p-4 transition-all hover:border-amber/40"
            >
              <div
                className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl p-4"
                style={{ backgroundColor: brand.bg }}
              >
                <Image
                  src={brand.image}
                  alt={brand.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain p-6"
                />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber">
                  {brand.eyebrow}
                </span>
                <h4 className="mt-0.5 font-display text-xs font-bold text-paper">
                  {brand.title}
                </h4>
                <p className="mt-1 text-[11px] text-muted">
                  {brand.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
