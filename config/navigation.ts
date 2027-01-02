/**
 * Site navigation: four top-level items, used by the header, the phone menu
 * and the footer. Every public page stays reachable from here.
 */

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  title?: string;
  links: NavLink[];
}

export interface NavItem {
  label: string;
  /** Set for a plain link. Items with groups open a menu instead. */
  href?: string;
  groups?: NavGroup[];
  /** Path prefixes that mark this item as current. */
  match: string[];
}

export const navigation: NavItem[] = [
  {
    label: "What we do",
    match: ["/privexa", "/cervigrade", "/digital-pathology", "/products", "/pipeline", "/partners"],
    groups: [
      {
        title: "We bring to New Zealand",
        links: [
          { label: "Digital pathology", href: "/digital-pathology", description: "How our pathology tools fit together" },
          { label: "Aiforia", href: "/products/aiforia", description: "AI-assisted digital pathology" },
          { label: "Algoscope", href: "/products/algoscope", description: "Sample tracking from surgery to lab" },
          { label: "All partner products", href: "/products" },
          { label: "Partners", href: "/partners", description: "Who we work with, and how to join" },
        ],
      },
      {
        title: "We build",
        links: [
          { label: "Privexa", href: "/privexa", description: "Use AI without sharing private details" },
          { label: "Privexa for pathology slides", href: "/privexa/wsi", description: "Under validation" },
          { label: "Privexa for Microsoft 365", href: "/privexa/microsoft-365", description: "Technical pilot for Copilot and Teams" },
          { label: "Platform and API", href: "/privexa/platform", description: "Put Privexa inside your product" },
          { label: "Deployment", href: "/privexa/deployment", description: "Hosted, private cloud or on-premises" },
          { label: "CerviGrade", href: "/cervigrade", description: "Cervical screening support, under clinical validation" },
        ],
      },
      {
        title: "We are working towards",
        links: [
          { label: "New diagnostics", href: "/pipeline", description: "Resistant infections, sepsis, cancer and more" },
          { label: "Trace", href: "/pipeline/trace", description: "Reviewed evidence for clinical studies, under evaluation" },
        ],
      },
    ],
  },
  {
    label: "Solutions",
    match: ["/solutions"],
    groups: [
      {
        links: [
          { label: "Healthcare and pathology", href: "/solutions#healthcare" },
          { label: "Financial services", href: "/solutions#financial-services" },
          { label: "Government and public sector", href: "/solutions#government" },
          { label: "Research and life sciences", href: "/solutions#research" },
          { label: "AI for the whole organisation", href: "/solutions#enterprise" },
        ],
      },
    ],
  },
  { label: "Trust", href: "/trust", match: ["/trust"] },
  {
    label: "Company",
    match: ["/company", "/news", "/resources", "/contact"],
    groups: [
      {
        links: [
          { label: "About Translyx", href: "/company" },
          { label: "News", href: "/news" },
          { label: "Videos, guides and FAQs", href: "/resources" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
];
