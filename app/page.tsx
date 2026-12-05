import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedWork from "@/components/FeaturedWork";
import Capabilities from "@/components/Capabilities";
import Experience from "@/components/Experience";
import ResultsProof from "@/components/ResultsProof";
import Tools from "@/components/Tools";
import Education from "@/components/Education";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <FeaturedWork />
        <ResultsProof />
        <Capabilities />
        <Experience />
        <Tools />
        <Education />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
