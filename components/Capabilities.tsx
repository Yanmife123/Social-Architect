import { capabilities } from "@/lib/data";

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="w-full border-y border-line bg-ink-2/40 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
                03 / Capabilities
              </span>
              <span className="h-px w-12 bg-line" />
              <span className="text-[11px] uppercase tracking-wider text-muted">
                Holistic Offerings
              </span>
            </div>
            <h2 className="font-display text-3xl font-extrabold text-paper lg:text-4xl">
              End-to-End Social &amp; Content Architecture
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Deploying cohesive marketing solutions designed to build
            authority, foster genuine belonging, and convert attention into
            repeatable pipeline value.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-line bg-ink-2 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber/50"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber/10 text-amber transition-colors group-hover:bg-amber group-hover:text-amber-dark">
                <span className="material-symbols-outlined text-2xl">
                  {item.icon}
                </span>
              </div>
              <h3 className="mb-2 font-display text-base font-bold text-paper">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
