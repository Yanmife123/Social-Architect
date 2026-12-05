import { education } from "@/lib/data";

export default function Education() {
  return (
    <section className="wrap grid gap-6 border-b border-line py-12 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
      <h2 className="font-display text-3xl tracking-tight">Education</h2>
      <div>
        <p className="text-sm font-semibold text-accent">{education.degree.years}</p>
        <h3 className="mt-1 font-display text-2xl">{education.degree.school}</h3>
        <p className="mt-1 text-sm text-muted">{education.degree.detail}</p>
        <p className="mt-3 text-sm text-muted">English · Full professional proficiency</p>
        <details className="mt-4 text-sm text-muted">
          <summary className="w-fit cursor-pointer font-semibold text-text">Earlier education</summary>
          <ul className="mt-2 space-y-1">
            {education.foundation.map((school) => (
              <li key={school.school}>{school.school} · {school.detail}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
