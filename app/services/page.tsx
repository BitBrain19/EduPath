import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesList from "@/components/sections/services/ServicesList";

export const metadata = {
  title: "Our Services | EduPath Consultancy",
  description: "Comprehensive education consultancy services including free counseling, application support, visa processing, and test preparation.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <ServicesHero />
      <ServicesList />
    </main>
  );
}

