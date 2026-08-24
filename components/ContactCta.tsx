export default function ContactCta() {
  return (
    <section id="contact" className="pb-22">
      <div className="mx-auto max-w-[1180px] px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl2 bg-amber p-10 text-amber-dark sm:p-14">
          <h2 className="max-w-[420px] font-display text-[26px] font-bold sm:text-[30px]">
            Ready to grow your brand&apos;s social presence?
          </h2>
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-2 rounded-full bg-amber-dark px-5 py-[11px] text-sm font-bold text-amber"
          >
            Book a call
          </a>
        </div>
      </div>
    </section>
  );
}
