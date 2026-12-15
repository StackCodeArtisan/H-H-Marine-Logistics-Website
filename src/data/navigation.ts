import { services } from "./services";

export type NavItem = { href: string; label: string; short?: string; children?: { href: string; label: string }[] };

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us", short: "About" },
  {
    href: "/services",
    label: "Services",
    children: services.map((s) => ({ href: `/services#${s.slug}`, label: s.title })),
  },
  { href: "/operations", label: "Operations & Capabilities", short: "Operations" },
  { href: "/projects", label: "Projects & Experience", short: "Projects" },
  { href: "/contact", label: "Contact Us", short: "Contact" },
];

export const quoteLink = { href: "/request-a-quote", label: "Request a Quote" } as const;
