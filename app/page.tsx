import Hero from "@/components/sections/Hero";
import StudyDestinations from "@/components/sections/StudyDestinations";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <StudyDestinations />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </main>
  );
}

