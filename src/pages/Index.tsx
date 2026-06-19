import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Hero, HowItWorks, Criteria, About, FAQ, FinalCTA } from "@/components/site/sections";

export default function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Criteria />
        <About />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
