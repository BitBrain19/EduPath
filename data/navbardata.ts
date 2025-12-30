export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/countries", label: "Countries" },
  { href: "/contact", label: "Contact" },
];

export const companyName = "EduPath";
