/**
 * What each product is, who makes it, and how ready it is.
 * Shown in the "Where each product stands today" table on the home page.
 *
 * Keep these in step with config/privexa.ts, config/cervigrade.ts and
 * config/products.ts. Change a status only when it has really changed.
 */

export interface PortfolioItem {
  name: string;
  href: string;
  maker: "Translyx" | "Partner";
  status: string;
}

export const portfolio: PortfolioItem[] = [
  { name: "Aiforia", href: "/products/aiforia", maker: "Partner", status: "Available" },
  // TODO: confirm with Algoscope. Their page says representation is being
  // finalised, while config/products.ts lists the product as "available".
  { name: "Algoscope", href: "/products/algoscope", maker: "Partner", status: "Partnership being finalised" },
  { name: "Privexa", href: "/privexa", maker: "Translyx", status: "Available on request" },
  { name: "Privexa for pathology slides", href: "/privexa/wsi", maker: "Translyx", status: "Under validation" },
  { name: "Privexa for Microsoft 365", href: "/privexa/microsoft-365", maker: "Translyx", status: "Technical pilot, test data only" },
  { name: "CerviGrade", href: "/cervigrade", maker: "Translyx", status: "Under clinical validation" },
  { name: "Trace", href: "/pipeline/trace", maker: "Translyx", status: "Under evaluation, not launched" },
];
