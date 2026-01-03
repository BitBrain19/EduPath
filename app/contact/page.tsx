import dynamic from "next/dynamic";
import ContactHero from "@/components/sections/contact/ContactHero";

// Dynamically import contact sections for better performance
const ContactForm = dynamic(
  () => import("@/components/sections/contact/ContactForm")
);
const ContactInfo = dynamic(
  () => import("@/components/sections/contact/ContactInfo")
);
const MapSection = dynamic(
  () => import("@/components/sections/contact/MapSection")
);

export const metadata = {
  title: "Contact Us | EduPath Consultancy",
  description:
    "Get in touch with EduPath Consultancy. Located in Putalisadak, Kathmandu. Call us at +977 985-1234567 or email info@edupath.com.np",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <ContactHero />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
      <MapSection />
    </main>
  );
}
