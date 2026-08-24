const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-10 border-b border-line bg-ink/85 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-8">
        <div className="flex items-center gap-2.5 font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-paper">
            <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
              <path d="M12 4 L21 12 L12 20 L3 12 Z" fill="#0B0B0D" />
            </svg>
          </span>
          Simeon Racheal
        </div>

        <ul className="hidden gap-9 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-muted hover:text-paper"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-amber px-5 py-[11px] text-sm font-bold text-amber-dark"
        >
          Book a call
        </a>
      </div>
    </nav>
  );
}
