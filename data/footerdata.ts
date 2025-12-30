import { IconType } from "react-icons";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

export interface FooterLink {
  href: string;
  label: string;
}

export interface SocialLink {
  icon: IconType;
  href: string;
  label: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
}

export const companyInfo = {
  name: "EduPath",
  tagline:
    "Nepal's most trusted education consultancy, guiding students to top universities worldwide since 2009.",
  foundedYear: 2009,
};

export const quickLinks: FooterLink[] = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/countries", label: "Study Destinations" },
  { href: "/contact", label: "Contact Us" },
];

export const studyDestinationLinks: FooterLink[] = [
  { href: "/countries#australia", label: "Australia" },
  { href: "/countries#usa", label: "USA" },
  { href: "/countries#uk", label: "UK" },
  { href: "/countries#canada", label: "Canada" },
  { href: "/countries#japan", label: "Japan" },
];

export const socialLinks: SocialLink[] = [
  { icon: FaFacebook, href: "#", label: "Facebook" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaLinkedin, href: "#", label: "LinkedIn" },
];

export const contactInfo: ContactInfo = {
  address: "Putalisadak, Kathmandu 44600, Nepal",
  phone: "+977 985-1234567",
  phoneHref: "tel:+9779851234567",
  email: "info@edupath.com.np",
  emailHref: "mailto:info@edupath.com.np",
};
