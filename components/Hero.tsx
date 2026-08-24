import Image from "next/image";

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-ink pb-16 pt-22">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 15% 0%, rgba(245,166,35,0.14), transparent 60%)",
        }}
      />
      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-10 px-8 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="mb-5 inline-block rounded-full bg-amber px-3.5 py-1.5 text-[13px] font-semibold text-amber-dark">
            Social media manager
          </span>

          <h1 className="font-display text-[38px] font-extrabold leading-[1.05] tracking-tight md:text-[56px]">
            Building brands that people{" "}
            <span className="text-amber">actually stop scrolling for.</span>
          </h1>

          <p className="mt-5 max-w-[480px] text-[17px] text-muted">
            I plan, create, and run social presence end to end — strategy,
            content, paid ads, and the reporting that proves it worked.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-amber px-5 py-[11px] text-sm font-bold text-amber-dark"
            >
              Book a call
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-[11px] text-sm font-bold text-paper"
            >
              See results
            </a>
          </div>

          <svg
            viewBox="0 0 220 40"
            fill="none"
            className="mt-9 w-[220px] opacity-80"
          >
            <path
              d="M4 30 C 60 10, 140 10, 216 26"
              stroke="#F7F5F1"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="relative order-first mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-xl2 bg-ink-2 md:order-last md:max-w-none">
          <Image
            src="/pics1.jpeg"
            alt="Portrait of Simeon Emmanuella Racheal"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>
    </header>
  );
}
