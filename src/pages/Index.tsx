import { Footer } from "@/components/site/Footer";
import { Hero, Features, WhyFounders, HowItWorks, Testimonials, FAQ, FinalCTA } from "@/components/site/sections";

export default function Index() {
  return (
    <>
      <main id="main">
        <Hero />
        <Features />
        <WhyFounders />
        <HowItWorks />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
