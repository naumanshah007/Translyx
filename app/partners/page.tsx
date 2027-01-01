import { ClosingCta, FlowStrip, IconGrid, JsonLd, PageHero, Section } from "@/components/site/blocks";
import { PartnerCards } from "@/components/site/PartnerCards";
import { partners } from "@/config/partners";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

const description =
  "Translyx is the New Zealand and Oceania partner for global clinical-technology innovators. Aiforia is our authorised digital pathology AI partner and Algoscope our surgery-to-pathology workflow automation partner.";

export const metadata = pageMetadata({
  title: "Partners — Aiforia, Algoscope & the Translyx Partner Network",
  description,
  path: "/partners",
  keywords: ["Translyx partners", "Aiforia partner New Zealand", "Algoscope partner New Zealand", "clinical technology partnership NZ", "become a partner New Zealand healthcare", "digital pathology AI partner"],
});

export default function PartnersPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Translyx Partners",
          url: `${siteConfig.url}/partners`,
          description,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Partners", item: `${siteConfig.url}/partners` },
            ],
          },
          about: partners.map((p) => ({ "@type": "Organization", name: p.name })),
        }}
      />
      <PageHero
        title="Your team in New Zealand and Oceania."
        lead={<p>You make great diagnostic or clinical technology. We know the hospitals, labs and rules here. Together we can get it used well.</p>}
        primary={{ label: "Become a partner", href: "/contact?topic=partner" }}
      >
        <FlowStrip
          label="How a partnership works"
          items={[
            { title: "You", body: "Bring a technology that works, and the evidence behind it." },
            { title: "Translyx", body: "Prepares it for this market: clinical fit, compliance, training and support." },
            { title: "Clinicians and labs", body: "Get a tool they can trust, with local people to call." },
          ]}
        />
      </PageHero>

      <Section id="why" title="What we do for you">
        <IconGrid
          items={[
            { icon: "globe", title: "Open doors", body: "Reach hospitals, laboratories, pathology groups and research teams." },
            { icon: "record", title: "Navigate the rules", body: "Position your product correctly, with no implied endorsement." },
            { icon: "clinician", title: "Earn clinical trust", body: "Plan adoption with human review and privacy built in." },
            { icon: "people", title: "Train and support", body: "Evaluation, onboarding and ongoing help on the ground." },
            { icon: "cube", title: "Handle logistics", body: "Supply and operational support for products entering the region." },
            { icon: "hospital", title: "Stand behind it", body: "An accountable New Zealand company representing your brand." },
          ]}
        />
      </Section>

      <Section id="partners" title="Who we work with" tone="soft">
        <PartnerCards />
        <p className="mt-10 max-w-[75ch] text-[0.9375rem] text-ink-muted">
          Aiforia and Algoscope own and develop their products. Please confirm regulatory status with each partner and the
          relevant authorities.
        </p>
      </Section>

      <span id="become-a-partner" />
      <ClosingCta
        title="Bring your technology to New Zealand."
        body="Tell us what you make and where it is used today. We usually reply within two business days."
        primary={{ label: "Become a partner", href: "/contact?topic=partner" }}
      />
    </>
  );
}
