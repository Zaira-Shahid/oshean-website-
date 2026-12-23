// Main menu and dropdowns, following the "Navigation menus" page of the design.
export type NavLink = { label: string; href: string };
export type NavGroup = { title?: string; links: NavLink[] };
export type NavItem = { label: string; href: string; groups?: NavGroup[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    groups: [
      {
        links: [
          { label: "Company introduction", href: "/about#introduction" },
          { label: "Our mission & vision", href: "/about#mission" },
          { label: "Our expertise", href: "/about#expertise" },
          { label: "Accreditations & affiliations", href: "/about#accreditations" },
          { label: "Partnerships", href: "/about#partnerships" },
          { label: "Why choose us", href: "/about#why" },
          { label: "Annual reports", href: "/about#reports" },
        ],
      },
    ],
  },
  {
    label: "Training",
    href: "/training",
    groups: [
      {
        title: "Training areas",
        links: [
          { label: "Occupational health & safety", href: "/training#areas" },
          { label: "Environment & sustainability", href: "/training#areas" },
          { label: "Fire safety & emergency", href: "/training#areas" },
          { label: "First aid & medical response", href: "/training#areas" },
          { label: "Competency skills-based training", href: "/training#areas" },
          { label: "Laws & regulations", href: "/training#areas" },
          { label: "Soft skills & HR", href: "/training#areas" },
        ],
      },
      {
        title: "Plan your training",
        links: [
          { label: "Training methods", href: "/training#methods" },
          { label: "Training calendar", href: "/training#calendar" },
          { label: "Training assessment", href: "/training#assessment" },
        ],
      },
    ],
  },
  {
    label: "Qualifications",
    href: "/qualifications",
    groups: [
      {
        links: [
          { label: "Awards", href: "/qualifications#awards" },
          { label: "Certifications", href: "/qualifications#certifications" },
          { label: "Diplomas", href: "/qualifications#diplomas" },
          { label: "Masters", href: "/qualifications#masters" },
        ],
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    groups: [
      {
        links: [
          { label: "Testing", href: "/services#testing" },
          { label: "Inspection", href: "/services#inspection" },
          { label: "Auditing", href: "/services#auditing" },
          { label: "Consulting", href: "/services#consulting" },
          { label: "Assurance", href: "/services#assurance" },
        ],
      },
    ],
  },
  {
    label: "Industry solutions",
    href: "/industries",
    groups: [
      {
        links: [
          { label: "Industries we serve", href: "/industries#industries" },
          { label: "Manpower supply", href: "/industries#manpower" },
          { label: "Outsourcing", href: "/industries#outsourcing" },
          { label: "HSE equipment supply", href: "/industries#equipment" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    groups: [
      {
        links: [
          { label: "Latest news & updates", href: "/resources#news" },
          { label: "Webinars & events", href: "/resources#events" },
          { label: "Job placement", href: "/resources#jobs" },
          { label: "Downloads", href: "/resources#downloads" },
          { label: "FAQs", href: "/resources#faqs" },
        ],
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];
