import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ResultsProof from "@/components/ResultsProof";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Tools from "@/components/Tools";
import ContactCta from "@/components/ContactCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ResultsProof />
      <Services />
      <Experience />
      <Tools />
      <ContactCta />
      <Footer />
    </main>
  );
}
