import { coreDomains, stack } from "@/lib/data";

export default function Tools() {
  return (
    <section
      id="toolkit"
      className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mb-14 max-w-2xl">
        <div className="mb-3 flex items-center gap-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-amber">
            06 / Competencies
          </span>
          <span className="h-px w-12 bg-line" />
          <span className="text-[11px] uppercase tracking-wider text-muted">
            Stack &amp; Capabilities
          </span>
        </div>
        <h2 className="font-display text-3xl font-extrabold text-paper lg:text-4xl">
          The Strategic Toolkit &amp; Software Matrix
        </h2>
        <p className="mt-2 text-sm text-muted">
          A synthesis of high-level creative direction and professional
          software proficiencies utilized to steer multi-brand operations.
        </p>
      </div>

      <div className="mb-14">
        <h3 className="mb-5 text-[11px] font-bold uppercase tracking-widest text-muted">
          Core Strategic Domains
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {coreDomains.map((domain) => (
            <span
              key={domain}
              className="cursor-default rounded-full border border-line bg-ink-2 px-4 py-2 text-xs text-paper transition-colors hover:border-amber/50"
            >
              {domain}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-5 text-[11px] font-bold uppercase tracking-widest text-muted">
          Production &amp; Management Stack
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {stack.map((tool) => (
            <div
              key={tool.name}
              className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-line bg-ink-2 p-4 text-center transition-all hover:border-amber/50"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber/10 text-amber transition-transform group-hover:scale-110">
                <span className="material-symbols-outlined text-xl">
                  {tool.icon}
                </span>
              </div>
              <span className="font-display text-xs font-bold text-paper">
                {tool.name}
              </span>
              <span className="text-[9px] uppercase text-muted">
                {tool.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
