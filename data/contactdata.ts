import { IconType } from "react-icons";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";

export interface HeroData {
  title: string;
  description: string;
}

export const contactHeroData: HeroData = {
  title: "Contact Us",
  description: "Get in touch with our expert consultants",
};

export interface ContactDetail {
  icon: IconType;
  title: string;
  content: string;
  link: string | null;
  color: string;
  bgColor: string;
}

export const contactDetails: ContactDetail[] = [
  {
    icon: FaMapMarkerAlt,
    title: "Address",
    content: "Putalisadak, Kathmandu 44600, Nepal",
    link: "https://maps.google.com/?q=Putalisadak,Kathmandu",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: FaPhone,
    title: "Phone",
    content: "+977 985-1234567",
    link: "tel:+9779851234567",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: FaEnvelope,
    title: "Email",
    content: "info@edupath.com.np",
    link: "mailto:info@edupath.com.np",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: FaClock,
    title: "Office Hours",
    content: "Sun-Fri: 9:00 AM - 6:00 PM",
    link: null,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
];

export const whatsappData = {
  title: "Chat on WhatsApp",
  description: "Get instant responses from our team",
  buttonText: "Start Chat",
  link: "https://wa.me/9779851234567",
};

export const mapData = {
  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1234567890!2d85.3240!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQzJzAyLjAiTiA4NcKwMTknMjYuNCJF!5e0!3m2!1sen!2snp!4v1234567890",
  title: "Our Location",
  description: "Visit us at our office in Putalisadak, Kathmandu",
};
