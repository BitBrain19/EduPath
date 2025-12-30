import dynamic from "next/dynamic";
import CountriesHero from "@/components/sections/countries/CountriesHero";

// Dynamically import CountriesGrid for better performance
const CountriesGrid = dynamic(
  () => import("@/components/sections/countries/CountriesGrid")
);

export const metadata = {
  title: "Study Destinations | EduPath Consultancy",
  description:
    "Explore study destinations: Australia, USA, UK, Canada, and Japan. Expert guidance for your study abroad journey.",
};

export default function CountriesPage() {
  return (
    <main className="min-h-screen">
      <CountriesHero />
      <CountriesGrid />
    </main>
  );
}
