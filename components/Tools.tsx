import { tools } from "@/lib/data";

export default function Tools() {
  return (
    <section className="py-22">
      <div className="mx-auto max-w-[1180px] px-8">
        <div className="mb-12 max-w-[560px]">
          <span className="text-[13px] font-bold uppercase tracking-wider text-amber">
            Toolkit
          </span>
          <h2 className="mt-2.5 font-display text-[34px] font-bold">
            Software I work in every day
          </h2>
        </div>

        <div className="flex flex-wrap gap-3.5 opacity-85">
          {tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-line bg-ink-2 px-4 py-2.5 text-[13px] text-muted"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
