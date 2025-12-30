import dynamic from "next/dynamic";
import ServicesHero from "@/components/sections/services/ServicesHero";

// Dynamically import ServicesList for better performance
const ServicesList = dynamic(
  () => import("@/components/sections/services/ServicesList")
);

export const metadata = {
  title: "Our Services | EduPath Consultancy",
  description:
    "Comprehensive education consultancy services including free counseling, application support, visa processing, and test preparation.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <ServicesHero />
      <ServicesList />
    </main>
  );
}
