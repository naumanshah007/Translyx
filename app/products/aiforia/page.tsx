import { Adoption } from "@/components/site/Adoption";
import { CheckList, ClosingCta, IconGrid, JsonLd, Notice, PageHero, RuleList, Section } from "@/components/site/blocks";
import { WidePicture } from "@/components/site/MediaPair";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

const description =
  "Translyx is an authorised non-exclusive business partner of Aiforia Technologies Plc in New Zealand, representing Aiforia Clinical Suites and Aiforia Create Platform for AI-assisted digital pathology workflows.";

export const metadata = pageMetadata({
  title: "Aiforia Digital Pathology AI — Authorised Partner Solution",
  description,
  path: "/products/aiforia",
  keywords: [
    "Aiforia New Zealand",
    "Aiforia partner New Zealand",
    "Aiforia Clinical Suites",
    "Aiforia Create",
    "digital pathology AI",
    "digital pathology New Zealand",
    "AI pathology",
    "Translyx Aiforia",
    "breast cancer AI pathology",
    "prostate cancer AI pathology",
    "lung cancer PD-L1 AI",
  ],
});

const suites = [
  { name: "Breast", models: "Breast cancer grading, ER, PR, HER2, Ki67, lymph node metastasis", note: "CE-IVD marked in EU/EEA" },
  { name: "Prostate", models: "Prostate cancer biopsy, PNI, G4 cribriform, HG-PIN", note: "Select models CE-IVD marked in EU/EEA" },
  { name: "Lung", models: "Lung cancer PD-L1", note: "CE-IVD marked in EU/EEA" },
  { name: "Gastric", models: "Gastric cancer, H. pylori", note: "Select models CE-IVD marked in EU/EEA" },
  { name: "Colon", models: "QuantCRC, lymph node metastasis", note: "Select models under performance studies" },
  { name: "Lymph node", models: "Breast cancer, melanoma and colorectal cancer metastasis", note: "CE-IVD marked in EU/EEA for select indications" },
];

export default function AiforiaPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Aiforia Digital Pathology AI — Translyx",
          url: `${siteConfig.url}/products/aiforia`,
          description,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Products", item: `${siteConfig.url}/products` },
              { "@type": "ListItem", position: 3, name: "Aiforia Digital Pathology AI", item: `${siteConfig.url}/products/aiforia` },
            ],
          },
          isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
        }}
      />
      <PageHero
        title="Aiforia measures. Pathologists decide."
        lead={<p>Aiforia marks and measures what it finds directly on the slide, so a pathologist can check it and decide.</p>}
        primary={{ label: "Discuss Aiforia", href: "/contact?topic=aiforia" }}
        secondary={{ label: "Visit Aiforia", href: "https://www.aiforia.com/aiforia-clinical-solutions", external: true }}
        note={<p>Translyx is an authorised partner of Aiforia Technologies Plc for New Zealand.</p>}
      >
        <WidePicture
          src="/images/partners/aiforia-lung-pdl1.webp"
          width={600}
          height={414}
          alt="Lung tissue with Aiforia's colour overlay marking individual cells"
          caption="Lung tissue with Aiforia’s cell-level overlay. Image: Aiforia."
        />
      </PageHero>

      <Section id="products" title="Two ways to use it">
        <IconGrid
          columns={2}
          items={[
            { icon: "clinician", title: "Clinical Suites", body: "For pathology labs. A worklist, a slide viewer, AI measurements and a report for each case, with consistent scoring." },
            { icon: "flask", title: "Aiforia Create", body: "For research teams. Train and test your own image analysis models in the cloud, with no coding. Research use only." },
          ]}
        />
      </Section>

      <Section
        id="suites"
        tone="soft"
        layout="split"
        title="What the Clinical Suites cover"
        lead={<p>Approval differs by model and by country. Check the current status before clinical use.</p>}
      >
        <RuleList items={suites.map((s) => ({ title: s.name, body: <>{s.models}<br /><span className="text-[0.9375rem] text-ink-muted">{s.note}</span></> }))} />
      </Section>

      <Section id="who" title="Who it helps">
        <IconGrid
          columns={4}
          items={[
            { icon: "hospital", title: "Pathology labs", body: "Scoring, grading and measurement support." },
            { icon: "flask", title: "Research teams", body: "Custom models for tissue images." },
            { icon: "record", title: "Preclinical studies", body: "Aiforia Studies supports work that follows GLP guidelines." },
            { icon: "chart", title: "Pharma and CROs", body: "Consistent, repeatable analysis across studies." },
          ]}
        />
      </Section>

      <Section id="authorisation" layout="split" title="Our role" lead={<p>We represent and promote Aiforia in New Zealand and help local teams evaluate it.</p>}>
        <CheckList
          items={[
            "Authorised, non-exclusive business partner of Aiforia Technologies Plc",
            "Covers New Zealand, for Clinical Suites and Aiforia Create",
            "Authorisation runs for one year from April 2026",
            "It cannot be transferred, and Aiforia may withdraw it at any time",
          ]}
        />
      </Section>

      <div className="mx-auto max-w-site px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <Notice title="Regulatory status and intended use">
          <p>
            Status and intended use vary by product and country. Several Clinical Suite models carry CE-IVD marking for diagnostic
            use in the EU/EEA. Outside the EU/EEA, they may be classed as research use only or performance studies only.
          </p>
          <p>
            Translyx does not claim Medsafe approval, TGA listing or any other endorsement for Aiforia products unless it has been
            explicitly confirmed. Please confirm status and local requirements with Aiforia and the relevant authorities.
          </p>
        </Notice>
      </div>

      <Adoption title="How we support an Aiforia evaluation" />
      <ClosingCta title="See Aiforia on the cases your team reads." primary={{ label: "Discuss Aiforia", href: "/contact?topic=aiforia" }} secondary={{ label: "All partner products", href: "/products" }} />
    </>
  );
}
