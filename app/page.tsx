import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";

// Dynamically import non-critical sections for better performance
const StudyDestinations = dynamic(
  () => import("@/components/sections/StudyDestinations")
);
const Services = dynamic(() => import("@/components/sections/Services"));
const WhyChooseUs = dynamic(() => import("@/components/sections/WhyChooseUs"));
const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials")
);
const CTASection = dynamic(() => import("@/components/sections/CTASection"));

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
