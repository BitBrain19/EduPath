import { IconType } from "react-icons";
import {
  FaMapMarkerAlt,
  FaGraduationCap,
  FaDollarSign,
  FaLanguage,
  FaHistory,
  FaAward,
  FaUsers,
  FaGlobe,
  FaBullseye,
  FaEye,
  FaHandshake,
  FaTrophy,
  FaUniversity,
  FaCertificate,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

export interface HeroData {
  title: string;
  description: string;
}

export const aboutHeroData: HeroData = {
  title: "About EduPath",
  description: "Your trusted partner in education consultancy since 2009",
};

// Company History
export interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: IconType;
}

export const milestones: Milestone[] = [
  {
    year: "2009",
    title: "Founded",
    description:
      "EduPath Consultancy was established in Kathmandu with a vision to help Nepalese students achieve their study abroad dreams.",
    icon: FaHistory,
  },
  {
    year: "2015",
    title: "Expansion",
    description:
      "Expanded services to cover all major study destinations including Australia, USA, UK, Canada, and Japan.",
    icon: FaGlobe,
  },
  {
    year: "2018",
    title: "5000+ Students",
    description:
      "Reached a milestone of successfully placing over 5000 students in top universities worldwide.",
    icon: FaUsers,
  },
  {
    year: "2024",
    title: "15 Years",
    description:
      "Celebrating 15 years of excellence with 95% visa success rate and partnerships with 50+ universities.",
    icon: FaAward,
  },
];

// Mission & Vision
export interface MissionVisionData {
  icon: IconType;
  title: string;
  description: string;
  color: string;
}

export const missionData: MissionVisionData = {
  icon: FaBullseye,
  title: "Our Mission",
  description:
    "To empower Nepalese students with expert guidance and comprehensive support to achieve their study abroad dreams. We are committed to providing transparent, personalized, and reliable consultancy services that open doors to world-class education opportunities.",
  color: "from-blue-500 to-blue-600",
};

export const visionData: MissionVisionData = {
  icon: FaEye,
  title: "Our Vision",
  description:
    "To become Nepal's most trusted and leading education consultancy, recognized for excellence in student placement, visa success, and comprehensive support. We envision a future where every aspiring student has access to quality education guidance and achieves their academic and career goals.",
  color: "from-green-500 to-green-600",
};

export interface CoreValue {
  title: string;
  description: string;
}

export const coreValues: CoreValue[] = [
  {
    title: "Integrity",
    description: "Transparent and honest in all our dealings",
  },
  {
    title: "Excellence",
    description: "Committed to delivering the highest quality service",
  },
  {
    title: "Student-Centric",
    description: "Your success is our top priority",
  },
];

// Team
export interface TeamMember {
  name: string;
  position: string;
  image: string;
  bio: string;
  email: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: "Rajesh Kumar",
    position: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
    bio: "15+ years of experience in education consultancy",
    email: "rajesh@edupath.com.np",
  },
  {
    name: "Priya Sharma",
    position: "Senior Consultant",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
    bio: "Expert in Australia and UK admissions",
    email: "priya@edupath.com.np",
  },
  {
    name: "Amit Thapa",
    position: "Visa Specialist",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
    bio: "95% visa success rate with 10+ years experience",
    email: "amit@edupath.com.np",
  },
  {
    name: "Sita Gurung",
    position: "Test Preparation Lead",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",
    bio: "IELTS and PTE expert trainer",
    email: "sita@edupath.com.np",
  },
];

// Achievements
export interface Achievement {
  icon: IconType;
  title: string;
  description: string;
  color: string;
}

export const achievements: Achievement[] = [
  {
    icon: FaTrophy,
    title: "Award-Winning Service",
    description: "Recognized as the best education consultancy in Nepal",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    icon: FaUniversity,
    title: "50+ Partner Universities",
    description: "Strong relationships with top universities worldwide",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: FaCertificate,
    title: "Certified Consultants",
    description: "All our consultants are certified and experienced",
    color: "from-green-500 to-green-600",
  },
  {
    icon: FaHandshake,
    title: "Trusted by Thousands",
    description: "5000+ successful student placements",
    color: "from-purple-500 to-purple-600",
  },
];
