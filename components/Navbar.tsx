const links = [
  { label: "Work", href: "#featured-work" },
  { label: "Services", href: "#capabilities" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <a
        href="#main-content"
        className="absolute left-4 top-4 z-50 -translate-y-24 rounded-full bg-plum px-4 py-2 text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="navigation-shell">
        <a href="#top" className="brand-link">
          <span aria-hidden="true" className="brand-mark">
            S
          </span>
          <span className="brand-name">
            The Social <em>Architect</em>
          </span>
        </a>

        <nav aria-label="Main navigation" className="navigation-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="navigation-contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
