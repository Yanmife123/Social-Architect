import { contact } from "@/lib/data";

export default function ContactCta() {
  return (
    <section id="contact" className="wrap py-16 lg:py-24">
      <div className="contact-panel scroll-reveal grid items-end gap-8 rounded-3xl p-7 text-on-accent sm:p-12 lg:grid-cols-[1fr_auto] lg:p-16">
        <div>
          <p className="kicker mb-4 !text-sun">Contact</p>
          <h2 className="section-title max-w-xl">Let&apos;s talk about your next project.</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-lilac sm:text-base">
            I&apos;m available for full-time roles, ongoing partnerships, and freelance projects.
          </p>
          <a href={`mailto:${contact.email}`} className="mt-5 inline-block max-w-full break-all text-sm underline underline-offset-4">
            {contact.email}
          </a>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${contact.email}`} className="action bg-sun text-plum hover:bg-on-accent">
            Email me <span aria-hidden="true">↗</span>
          </a>
          <a href={contact.whatsappHref} target="_blank" rel="noopener" className="action contact-outline hover:bg-white/10">
            WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
