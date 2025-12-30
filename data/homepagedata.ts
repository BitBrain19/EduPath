import { IconType } from "react-icons";
import {
  FaUserGraduate,
  FaFileAlt,
  FaPassport,
  FaBook,
  FaAward,
  FaUsers,
  FaCheckCircle,
  FaGlobe,
} from "react-icons/fa";

// Hero Section Data
export interface HeroData {
  title: string;
  highlightedWord: string;
  subtitle: string;
  description: string;
  buttons: {
    primary: {
      text: string;
      href: string;
    };
    secondary: {
      text: string;
      href: string;
    };
  };
  heroImage: {
    src: string;
    alt: string;
  };
}

export const heroData: HeroData = {
  title: "Your Trusted Education Consultancy in",
  highlightedWord: "Kathmandu",
  subtitle: "Study Abroad with Confidence",
  description:
    "Expert guidance for Australia, USA, UK, Canada & Japan. Free counseling to help you choose the right path.",
  buttons: {
    primary: {
      text: "Free Counseling",
      href: "/free-counseling",
    },
    secondary: {
      text: "WhatsApp Us",
      href: "https://wa.me/9779851234567",
    },
  },
  heroImage: {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    alt: "Students studying together",
  },
};

// Study Destinations Data
export interface Destination {
  id: string;
  name: string;
  flag: string;
  image: string;
  description: string;
}

export const studyDestinations: Destination[] = [
  {
    id: "australia",
    name: "Australia",
    flag: "https://flagcdn.com/w320/au.png",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    description: "World-class universities and stunning landscapes",
  },
  {
    id: "usa",
    name: "USA",
    flag: "https://flagcdn.com/w320/us.png",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80",
    description: "Top-ranked institutions and diverse opportunities",
  },
  {
    id: "uk",
    name: "UK",
    flag: "https://flagcdn.com/w320/gb.png",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80",
    description: "Rich academic heritage and cultural excellence",
  },
  {
    id: "canada",
    name: "Canada",
    flag: "https://flagcdn.com/w320/ca.png",
    image:
      "https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=600&q=80",
    description: "High-quality education and welcoming environment",
  },
  {
    id: "japan",
    name: "Japan",
    flag: "https://flagcdn.com/w320/jp.png",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
    description: "Innovation, technology, and unique culture",
  },
];

// Services Data
export interface Service {
  icon: IconType;
  title: string;
  description: string;
  color: string;
}

export const services: Service[] = [
  {
    icon: FaUserGraduate,
    title: "Free Counseling",
    description:
      "Expert guidance to help you choose the right course and university based on your interests and career goals.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: FaFileAlt,
    title: "Application Support",
    description:
      "Complete assistance with university applications, document preparation, and submission processes.",
    color: "from-green-500 to-green-600",
  },
  {
    icon: FaPassport,
    title: "Visa Processing",
    description:
      "Professional visa application support with high success rate. We handle all documentation and procedures.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: FaBook,
    title: "Test Preparation",
    description:
      "Comprehensive preparation for IELTS, PTE, TOEFL, and other standardized tests with expert tutors.",
    color: "from-orange-500 to-orange-600",
  },
];

// Why Choose Us Data
export interface Stat {
  icon: IconType;
  number: number;
  suffix: string;
  label: string;
  color: string;
}

export const stats: Stat[] = [
  {
    icon: FaAward,
    number: 15,
    suffix: "+",
    label: "Years of Experience",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: FaUsers,
    number: 5000,
    suffix: "+",
    label: "Students Placed",
    color: "from-green-500 to-green-600",
  },
  {
    icon: FaCheckCircle,
    number: 95,
    suffix: "%",
    label: "Visa Success Rate",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: FaGlobe,
    number: 50,
    suffix: "+",
    label: "Partner Universities",
    color: "from-orange-500 to-orange-600",
  },
];

export const whyChooseUsFeatures: string[] = [
  "Expert consultants with years of experience",
  "Personalized guidance for each student",
  "Strong relationships with top universities",
  "End-to-end support from application to visa",
  "Transparent process with no hidden fees",
  "Proven track record of success",
];

// Testimonials Data
export interface Testimonial {
  name: string;
  country: string;
  university: string;
  image: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    country: "Australia",
    university: "University of Melbourne",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    rating: 5,
    text: "EduPath made my dream of studying in Australia come true. Their guidance was exceptional, and they helped me through every step of the process. Highly recommended!",
  },
  {
    name: "Rajesh Thapa",
    country: "USA",
    university: "MIT",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    rating: 5,
    text: "The team at EduPath is professional and knowledgeable. They helped me secure admission to MIT with a scholarship. I couldn't have done it without them.",
  },
  {
    name: "Sita Gurung",
    country: "UK",
    university: "Oxford University",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    rating: 5,
    text: "From application to visa, EduPath supported me throughout. Their expertise and dedication are unmatched. Thank you for making my Oxford dream a reality!",
  },
];

// CTA Section Data
export interface CTAData {
  title: string;
  description: string;
  buttons: {
    primary: {
      text: string;
      href: string;
    };
    secondary: {
      text: string;
      href: string;
      phone: string;
    };
  };
}

export const ctaData: CTAData = {
  title: "Ready to Start Your Journey?",
  description:
    "Get free counseling from our expert consultants today. Your dream university is just a call away.",
  buttons: {
    primary: {
      text: "Book Free Consultation",
      href: "/free-counseling",
    },
    secondary: {
      text: "Call Now: +977 985-1234567",
      href: "tel:+9779851234567",
      phone: "+977 985-1234567",
    },
  },
};
