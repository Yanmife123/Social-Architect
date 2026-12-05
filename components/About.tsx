import { pillars } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="border-y border-line bg-tint py-16 lg:py-24">
      <div className="wrap grid items-start gap-9 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <p className="kicker mb-3">About me</p>
          <h2 className="section-title">How I work</h2>
          <blockquote className="mt-6 border-l-2 border-accent pl-5 font-display text-2xl italic leading-snug text-plum sm:text-3xl">
            &ldquo;Social media should build trust, strengthen relationships, and support business growth.&rdquo;
          </blockquote>
        </div>

        <div className="space-y-5 leading-relaxed text-muted">
          <p>
            I help brands build a consistent online presence through strategy, content, and community. Over the past four years, I&apos;ve worked with teams in beauty, real estate, creative services, media, technology, and community-led organisations.
          </p>
          <p>
            My work spans content creation, audience engagement, brand positioning, paid campaigns, and analytics. I start with the audience and build a process the team can sustain.
          </p>
          <dl className="divide-y divide-line border-y border-line">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="py-3">
                <dt className="font-semibold text-text">{pillar.title}</dt>
                <dd className="mt-1 text-sm">{pillar.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
