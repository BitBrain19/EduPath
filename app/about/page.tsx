import dynamic from "next/dynamic";
import AboutHero from "@/components/sections/about/AboutHero";

// Dynamically import non-critical sections
const CompanyHistory = dynamic(
  () => import("@/components/sections/about/CompanyHistory")
);
const MissionVision = dynamic(
  () => import("@/components/sections/about/MissionVision")
);
const Team = dynamic(() => import("@/components/sections/about/Team"));
const Achievements = dynamic(
  () => import("@/components/sections/about/Achievements")
);

export const metadata = {
  title: "About Us | EduPath Consultancy",
  description:
    "Learn about EduPath Consultancy - Nepal's most trusted education consultancy since 2009.",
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
