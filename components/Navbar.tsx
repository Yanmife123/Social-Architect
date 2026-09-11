import Image from "next/image";
import { marqueeItems, navLinks } from "@/lib/data";

export default function Navbar() {
  const ticker = [...marqueeItems, ...marqueeItems];

  return (
    <>
      <div className="sticky top-0 z-50 w-full select-none overflow-hidden border-b border-line bg-ink-2/90 py-2.5 backdrop-blur-md">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
          {ticker.map((item, i) => (
            <span key={i} className="flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  i % 2 === 0 ? "bg-amber" : "bg-paper/40"
                }`}
              />
              {item}
            </span>
          ))}
        </div>
      </div>

      <header className="pointer-events-none fixed left-0 right-0 top-12 z-40 px-4 sm:px-6">
        <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full border border-line bg-ink-2/80 px-5 py-2.5 shadow-2xl shadow-black/80 backdrop-blur-xl">
          <a className="group flex shrink-0 items-center gap-3" href="#">
            <div className="flex h-8 w-auto items-center justify-center">
              <Image
                src="/logo/mark.svg"
                alt="SER Monogram Logo"
                width={24}
                height={28}
                className="object-contain"
              />
            </div>
            <div className="hidden flex-col text-left sm:flex">
              <span className="font-display text-xs font-bold leading-none tracking-tight text-paper transition-colors group-hover:text-amber">
                Simeon Emmanuella
              </span>
              <span className="mt-0.5 text-[9px] uppercase tracking-widest text-muted">
                The Social Architect
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-[13px] font-medium text-muted lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 transition-colors hover:text-amber ${
                  link.featured ? "font-semibold text-paper" : ""
                }`}
              >
                {link.featured && (
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                )}
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-line bg-ink-3 px-3 py-1 md:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                Available Q3/Q4
              </span>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-amber px-4 py-2 text-xs font-bold text-amber-dark shadow-lg shadow-amber/20 transition-all hover:scale-[1.02] hover:bg-amber/90 sm:px-5"
            >
              Let&apos;s Collaborate
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
