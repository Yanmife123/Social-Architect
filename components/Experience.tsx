import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="wrap grid gap-8 py-16 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16 lg:py-24">
      <div>
        <p className="kicker mb-3">Experience</p>
        <h2 className="section-title">Where I&apos;ve worked</h2>
      </div>

      <ol className="divide-y divide-line border-y border-line">
        {experience.map((job) => (
          <li key={job.company} className="scroll-reveal grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <p className={`pt-1 text-xs font-semibold ${job.current ? "text-accent" : "text-muted"}`}>
              {job.date}
            </p>
            <div>
              <h3 className="font-display text-2xl leading-tight">{job.company}</h3>
              <p className="mt-1 text-sm font-semibold text-text">{job.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{job.description}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-tint px-2.5 py-1 text-xs text-muted">{tag}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
