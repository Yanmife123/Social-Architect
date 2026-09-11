"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/lib/data";

export default function ContactCta() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="glow-amber-lg relative overflow-hidden rounded-3xl border border-line bg-ink-2 p-8 shadow-2xl lg:p-14">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber">
              Let&apos;s Collaborate
            </div>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-paper lg:text-4xl">
              Ready to build a stronger, more consistent online presence?
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              I&rsquo;m open to full-time, contract, and freelance
              opportunities with businesses that value creativity, strategy,
              and long-term growth.
            </p>

            <div className="space-y-3 pt-3">
              <a
                href={`mailto:${contact.email}`}
                className="group flex items-center justify-between rounded-xl border border-line bg-ink p-4 transition-colors hover:border-amber/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber/10 text-amber">
                    <span className="material-symbols-outlined text-lg">
                      mail
                    </span>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted">
                      Direct Email
                    </div>
                    <div className="font-display text-xs font-bold text-paper">
                      {contact.email}
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-base text-muted transition-colors group-hover:text-amber">
                  arrow_outward
                </span>
              </a>

              <a
                href={contact.whatsappHref}
                rel="noopener"
                target="_blank"
                className="group flex items-center justify-between rounded-xl border border-line bg-ink p-4 transition-colors hover:border-amber/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber/10 text-amber">
                    <span className="material-symbols-outlined text-lg">
                      chat
                    </span>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted">
                      Direct WhatsApp / Phone
                    </div>
                    <div className="font-display text-xs font-bold text-paper">
                      {contact.whatsapp}
                    </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-base text-muted transition-colors group-hover:text-amber">
                  arrow_outward
                </span>
              </a>

              <div className="flex items-center gap-2 pt-2">
                {contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    rel="noopener"
                    target="_blank"
                    className="flex-1 rounded-xl border border-line bg-ink px-3 py-2.5 text-center text-xs font-semibold text-paper transition-colors hover:border-amber/40"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-ink p-7 lg:col-span-7 lg:p-9">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-muted"
                    htmlFor="fullName"
                  >
                    Your Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="e.g. Alex Sterling"
                    className="w-full rounded-xl border border-line bg-ink-3 px-4 py-3 text-xs text-paper placeholder:text-muted/50 focus:border-amber focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-muted"
                    htmlFor="workEmail"
                  >
                    Email Address
                  </label>
                  <input
                    id="workEmail"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-line bg-ink-3 px-4 py-3 text-xs text-paper placeholder:text-muted/50 focus:border-amber focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-muted"
                    htmlFor="projectType"
                  >
                    Engagement Model
                  </label>
                  <select
                    id="projectType"
                    className="w-full rounded-xl border border-line bg-ink-3 px-4 py-3 text-xs text-paper focus:border-amber focus:outline-none"
                  >
                    <option value="fulltime">Full-Time Placement</option>
                    <option value="contract">
                      Monthly Strategic Retainer
                    </option>
                    <option value="campaign">
                      Campaign Strategy &amp; Launch
                    </option>
                    <option value="audit">
                      Comprehensive Channel Audit
                    </option>
                  </select>
                </div>
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-muted"
                    htmlFor="budgetRange"
                  >
                    Project / Monthly Budget
                  </label>
                  <select
                    id="budgetRange"
                    className="w-full rounded-xl border border-line bg-ink-3 px-4 py-3 text-xs text-paper focus:border-amber focus:outline-none"
                  >
                    <option value="tier1">$1,500 – $3,000 / month</option>
                    <option value="tier2">$3,000 – $5,000 / month</option>
                    <option value="tier3">$5,000+ / Custom Retainer</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-muted"
                  htmlFor="inquiryMessage"
                >
                  Strategic Goals &amp; Context
                </label>
                <textarea
                  id="inquiryMessage"
                  required
                  rows={4}
                  placeholder="Tell me about your current brand challenges, desired timeline, or key channels needing intervention..."
                  className="w-full rounded-xl border border-line bg-ink-3 px-4 py-3 text-xs text-paper placeholder:text-muted/50 focus:border-amber focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-amber px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-amber-dark shadow-lg shadow-amber/20 transition-all hover:scale-[1.01] hover:bg-amber/90"
                >
                  <span>Send Strategic Inquiry</span>
                  <span className="material-symbols-outlined text-sm">
                    send
                  </span>
                </button>
              </div>

              {submitted && (
                <div className="rounded-xl border border-amber/30 bg-amber/15 p-4 text-center text-xs font-medium text-amber">
                  Thank you! Your strategic briefing has been received.
                  Simeon will respond within 24 business hours.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
