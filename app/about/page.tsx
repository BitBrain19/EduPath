import AboutHero from "@/components/sections/about/AboutHero";
import CompanyHistory from "@/components/sections/about/CompanyHistory";
import MissionVision from "@/components/sections/about/MissionVision";
import Team from "@/components/sections/about/Team";
import Achievements from "@/components/sections/about/Achievements";

export const metadata = {
  title: "About Us | EduPath Consultancy",
  description: "Learn about EduPath Consultancy - Nepal's most trusted education consultancy since 2009.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <CompanyHistory />
      <MissionVision />
      <Achievements />
      <Team />
    </main>
  );
}

