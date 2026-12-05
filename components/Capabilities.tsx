import { capabilities } from "@/lib/data";

export default function Capabilities() {
  return (
    <section id="capabilities" className="wrap py-16 lg:py-24">
      <p className="kicker mb-3">Services</p>
      <h2 className="section-title mb-8 lg:mb-12">What I can help with</h2>
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((item) => (
          <article key={item.title} className="service-card p-6">
            <h3 className="font-display text-xl leading-tight text-plum">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
