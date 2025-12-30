import dynamic from "next/dynamic";
import CounselingHero from "@/components/sections/counseling/CounselingHero";

// Dynamically import CounselingForm for better performance
const CounselingForm = dynamic(
  () => import("@/components/sections/counseling/CounselingForm")
);

export const metadata = {
  title: "Free Counseling | EduPath Consultancy",
  description:
    "Book your free counseling session with our expert consultants. Get personalized guidance for your study abroad journey.",
};

export default function FreeCounselingPage() {
  return (
    <main className="min-h-screen">
      <CounselingHero />
      <CounselingForm />
    </main>
  );
}
