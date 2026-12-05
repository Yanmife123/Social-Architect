import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="kicker mb-5">Social media · Content · Community</p>
          <h1 id="hero-title" className="hero-heading">
            <span className="headline-mask"><span>Social content that</span></span>{" "}
            <span className="headline-mask"><em className="hero-highlight">builds community.</em></span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m <strong className="font-semibold text-text">Emmanuella Simeon Racheal</strong>, a social media manager and digital marketing professional with over four years of experience helping brands grow their presence online.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#featured-work" className="action action-primary">
              Explore my work <span aria-hidden="true">↘</span>
            </a>
            <a href="#contact" className="action action-outline">Get in touch</a>
          </div>
          <p className="mt-7 flex items-center gap-2.5 text-sm text-muted">
            <span aria-hidden="true" className="availability-dot size-2 shrink-0 rounded-full bg-[#257652]" />
            Open to full-time, contract, and freelance work
          </p>
        </div>

        <figure className="hero-portrait relative p-3 sm:p-4">
          <div className="portrait-window relative aspect-[5/6] overflow-hidden bg-line">
            <Image
              src="/portrait-emmanuella.jpg"
              alt="Emmanuella Simeon Racheal smiling in a white shirt"
              fill
              preload
              sizes="(min-width: 1200px) 475px, (min-width: 768px) 45vw, 90vw"
              className="object-cover object-[center_38%]"
            />
          </div>
          <span className="portrait-orbit" aria-hidden="true"><span /></span>
          <figcaption className="portrait-caption relative flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-1 pt-3">
            <span className="font-display text-lg leading-tight">Emmanuella Simeon Racheal</span>
            <label className="motion-control items-center gap-1.5 border border-white/50 px-2 py-1 text-xs font-semibold">
              <input type="checkbox" className="size-3.5 accent-accent" />
              Pause motion
            </label>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
