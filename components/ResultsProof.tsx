import { metrics } from "@/lib/data";
import ViewportReveal from "@/components/ViewportReveal";

export default function ResultsProof() {
  return (
    <section id="proof" className="impact-band py-16 lg:py-20">
      <div className="wrap grid gap-8 lg:grid-cols-[0.75fr_2fr] lg:gap-14">
        <div>
          <p className="kicker mb-3">Results</p>
          <h2 className="section-title">Client impact</h2>
        </div>
        <ViewportReveal className="grid gap-x-7 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.title} data-display-reveal="impact-value-in" className="impact-entry relative border-t border-white/40 pt-4">
              <p className="impact-value font-display text-2xl leading-tight text-sun">{metric.value}</p>
              <div className="impact-copy">
                <h3 className="mt-1 text-sm font-bold">{metric.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-lilac">{metric.description}</p>
              </div>
            </div>
          ))}
        </ViewportReveal>
      </div>
    </section>
  );
}
