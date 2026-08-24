import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="py-22">
      <div className="mx-auto max-w-[1180px] px-8">
        <div className="mb-12 max-w-[560px]">
          <span className="text-[13px] font-bold uppercase tracking-wider text-amber">
            What I do
          </span>
          <h2 className="mt-2.5 font-display text-[34px] font-bold">
            Everything a brand&apos;s social presence needs
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl2 border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="flex min-h-[170px] flex-col justify-between bg-ink p-7"
            >
              <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-ink-3 text-amber">
                ◆
              </span>
              <h3 className="text-[16px] font-semibold">{service}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
