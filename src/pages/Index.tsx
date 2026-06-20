import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Hero, ProofBand, WhyUs, HowItWorks, Criteria, Assurance, Testimonials, About, FAQ, FinalCTA } from "@/components/site/sections";

export default function Index() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <ProofBand />
        <WhyUs />
        <HowItWorks />
        <Criteria />
        <Assurance />
        <Testimonials />
        <About />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
