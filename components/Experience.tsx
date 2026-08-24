import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-22">
      <div className="mx-auto max-w-[1180px] px-8">
        <div className="mb-12 max-w-[560px]">
          <span className="text-[13px] font-bold uppercase tracking-wider text-amber">
            Experience
          </span>
          <h2 className="mt-2.5 font-display text-[34px] font-bold">
            Where I&apos;ve worked
          </h2>
        </div>

        <div className="border-t border-line">
          {experience.map((job) => (
            <div
              key={job.company}
              className="grid grid-cols-1 items-baseline gap-2 border-b border-line py-6 sm:grid-cols-[1fr_auto] sm:gap-5"
            >
              <div>
                <div className="text-[16px] font-bold">{job.role}</div>
                <div className="mt-1 text-[13px] font-semibold uppercase tracking-wide text-amber">
                  {job.company}
                </div>
              </div>
              <div className="whitespace-nowrap text-[14px] text-muted">
                {job.date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
