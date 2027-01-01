import { Adoption } from "@/components/site/Adoption";
import { ClosingCta, JsonLd, PageHero, Section } from "@/components/site/blocks";
import { PartnerCards } from "@/components/site/PartnerCards";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

const description =
  "Translyx partner products — Aiforia digital pathology AI (authorised partner solution) and Algoscope surgery-to-pathology workflow automation — represented and supported by Translyx in New Zealand and Oceania.";

export const metadata = pageMetadata({
  title: "Products — Aiforia & Algoscope Partner Solutions",
  description,
  path: "/products",
  keywords: ["Translyx products", "Aiforia digital pathology", "Algoscope", "surgery-to-pathology workflow automation", "partner products New Zealand", "clinical technology NZ"],
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Translyx Products",
          url: `${siteConfig.url}/products`,
          description,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Products", item: `${siteConfig.url}/products` },
            ],
          },
          isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
        }}
      />
      <PageHero
        title="Proven technology, with a local team behind it."
        lead={<p>We represent specialist pathology products in New Zealand and Oceania, and support the people who use them.</p>}
        primary={{ label: "Arrange a walkthrough", href: "/contact?topic=walkthrough" }}
        secondary={{ label: "See what we build", href: "/privexa" }}
      />
      <section aria-label="Partner products" className="mx-auto max-w-site px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <PartnerCards as="h2" />
      </section>
      <Adoption />
      <Section
        id="ownership"
        layout="split"
        title="Who makes what"
        lead={<p>Aiforia and Algoscope own and develop their products. Translyx does not.</p>}
      >
        <p className="max-w-[60ch] text-[1.375rem] leading-snug tracking-[-0.01em]">
          Our job is to help you judge whether a product fits, check what it is approved for, and support your team once you
          choose it. Always confirm regulatory status with the maker and the relevant authority.
        </p>
      </Section>
      <ClosingCta title="See a product using your own workflow." primary={{ label: "Arrange a walkthrough", href: "/contact?topic=walkthrough" }} />
    </>
  );
}
