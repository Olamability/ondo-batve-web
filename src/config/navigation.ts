export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Programmes", href: "/programmes" },
  { label: "Institutions", href: "/colleges" },
  { label: "Trade Test", href: "/trade-test" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const headerCta: NavItem = {
  label: "Verify Certificate",
  href: "/verify",
};

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "The Board",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Programmes & Trades", href: "/programmes" },
      { label: "Institutions", href: "/colleges" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Trade Test & Certification", href: "/trade-test" },
      { label: "Verify a Certificate", href: "/verify" },
      { label: "Admissions", href: "/admissions" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "News & Events", href: "/news" },
      { label: "Publications", href: "/publications" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];
