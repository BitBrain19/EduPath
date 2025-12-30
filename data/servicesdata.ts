import { IconType } from "react-icons";
import { FaUserGraduate, FaFileAlt, FaPassport, FaBook } from "react-icons/fa";

export interface HeroData {
  title: string;
  description: string;
}

export const servicesHeroData: HeroData = {
  title: "Our Services",
  description: "Comprehensive support for your study abroad journey",
};

export interface ServiceDetail {
  icon: IconType;
  title: string;
  description: string;
  features: string[];
  color: string;
  bgColor: string;
}

export const servicesDetailData: ServiceDetail[] = [
  {
    icon: FaUserGraduate,
    title: "Free Counseling",
    description:
      "Expert guidance to help you choose the right course and university based on your interests and career goals.",
    features: [
      "Personalized career counseling",
      "University and course selection",
      "Scholarship opportunities",
      "Application timeline planning",
    ],
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: FaFileAlt,
    title: "Application Support",
    description:
      "Complete assistance with university applications, document preparation, and submission processes.",
    features: [
      "Application form filling",
      "Document preparation and verification",
      "Statement of Purpose (SOP) writing",
      "Letter of Recommendation (LOR) assistance",
    ],
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: FaPassport,
    title: "Visa Processing",
    description:
      "Professional visa application support with high success rate. We handle all documentation and procedures.",
    features: [
      "Visa application preparation",
      "Document verification",
      "Interview preparation",
      "Post-visa support",
    ],
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: FaBook,
    title: "Test Preparation",
    description:
      "Comprehensive preparation for IELTS, PTE, TOEFL, and other standardized tests with expert tutors.",
    features: [
      "IELTS preparation",
      "PTE coaching",
      "TOEFL training",
      "Mock tests and practice materials",
    ],
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
  },
];
