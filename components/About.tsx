import Image from "next/image";
import ViewportReveal from "@/components/ViewportReveal";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="about-section border-y border-line py-14 lg:py-24">
      <ViewportReveal className="wrap grid items-start gap-y-7 lg:grid-cols-[1.02fr_1.15fr] lg:gap-x-16">
        <div className="lg:col-start-2 lg:row-start-1" data-display-reveal="about-paragraph-in">
          <h2 id="about-title" className="about-title">About <em>me.</em></h2>
          <p className="about-lead mt-5 font-display text-xl leading-snug sm:text-2xl">
            I am <strong>Emmanuella Simeon Racheal</strong>, a Social Media Manager and Digital Marketing Professional with over four years of experience working with brands to build, communicate, and strengthen their presence across digital platforms.
          </p>
        </div>

        <div data-display-reveal="about-light-pass" className="about-portraits lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center">
          <div className="about-photo about-photo-mono">
            <Image
              src="/portrait-emmanuella-monochrome.jpg"
              alt="Black-and-white portrait of Emmanuella smiling with her arms crossed"
              fill
              sizes="(min-width: 1200px) 260px, (min-width: 1024px) 23vw, (min-width: 640px) 265px, 45vw"
              className="object-cover"
            />
          </div>
          <div className="about-photo about-photo-color">
            <Image
              src="/portrait-emmanuella-profile.jpg"
              alt="Color portrait of Emmanuella looking over her shoulder"
              fill
              sizes="(min-width: 1200px) 250px, (min-width: 1024px) 22vw, (min-width: 640px) 250px, 44vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="about-copy space-y-4 leading-relaxed lg:col-start-2 lg:row-start-2">
          <p data-display-reveal="about-paragraph-in">
            I see social media as an important part of how a business is perceived, understood, and remembered. That understanding influences how I approach my work. I pay attention to how a brand communicates, the people it needs to reach, the conversations happening around it, and the kind of content that will move it closer to its objectives.
          </p>
          <p data-display-reveal="about-paragraph-in">
            My experience spans social media management, content development, brand communication, digital marketing, campaign execution and community management. I have worked with different brands and business categories, which has taught me that there is no universal formula for managing a brand online. Every business requires an approach that reflects its identity, audience, and goals.
          </p>
          <p data-display-reveal="about-paragraph-in">
            I bring a combination of creative thinking, practical execution and strategic direction to my work. I am interested in understanding the business behind the page, not just managing the page itself.
          </p>
          <p data-display-reveal="about-paragraph-in" className="about-conclusion">
            Ultimately, I want my work to be useful, intentional, and measurable. I want to help brands communicate better, build credibility, and create a digital presence that supports where they are going.
          </p>
        </div>
      </ViewportReveal>
    </section>
  );
}
