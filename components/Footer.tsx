import Image from "next/image";
import { contact } from "@/lib/data";

const navigation = [
  { label: "About Philosophy", href: "#about" },
  { label: "Client Showcase", href: "#featured-work" },
  { label: "Core Capabilities", href: "#capabilities" },
  { label: "Career Milestones", href: "#experience" },
  { label: "Proof & Metrics", href: "#proof" },
];

const network = [
  ...contact.socials,
  { label: "WhatsApp", href: contact.whatsappHref },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-line bg-ink pb-12 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-line pb-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center gap-3">
              <Image
                src="/logo/mark.svg"
                alt="SER Monogram Logo"
                width={21}
                height={24}
                className="object-contain"
              />
              <span className="font-display text-xs font-bold text-paper">
                Simeon Emmanuella Racheal
              </span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-muted">
              Content Marketing Specialist &amp; Community Strategist
              architecting high-yield community and editorial resonance for
              brands worldwide.
            </p>
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-1.5 font-display text-sm font-bold text-paper transition-colors hover:text-amber"
            >
              {contact.email}
              <span className="material-symbols-outlined text-xs text-amber">
                arrow_outward
              </span>
            </a>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-paper">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs text-muted">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-amber"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-paper">
              Network
            </h3>
            <ul className="space-y-2 text-xs text-muted">
              {network.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    rel="noopener"
                    target="_blank"
                    className="flex items-center justify-between transition-colors hover:text-amber"
                  >
                    <span>{item.label}</span>
                    <span className="material-symbols-outlined text-[12px]">
                      north_east
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-muted sm:flex-row">
          <p>© 2026 Simeon Emmanuella Racheal. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Dark Editorial Edition</span>
            <span className="text-line">•</span>
            <span className="text-amber">Built for Scalable Conversion</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
