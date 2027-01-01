import type { Metadata } from "next";

import { CheckList, ClosingCta, Faq, IconGrid, JsonLd, PageHero, RuleList, Section, Steps } from "@/components/site/blocks";
import { siteConfig } from "@/config/site";

const description =
  "Trace is a Translyx pipeline capability under evaluation — reviewer-gated synthetic control arm workflows with manual benchmark comparison, lineage, visible limitations, and submission-oriented packaging. Not a publicly launched product.";

// No explicit image: the card comes from ./opengraph-image.tsx.
export const metadata: Metadata = {
  title: "Trace — Pipeline Capability",
  description,
  keywords: [
    "reviewer-gated synthetic control arm",
    "synthetic control arm workflow",
    "clinical evidence workflow",
    "biotech synthetic control",
    "pharma CRO submission package",
    "audit-traceable clinical AI",
    "Translyx pipeline",
  ],
  alternates: { canonical: "/pipeline/trace" },
  openGraph: { title: "Trace — Pipeline Capability | Translyx", description, url: `${siteConfig.url}/pipeline/trace`, siteName: siteConfig.name },
  twitter: { card: "summary_large_image", title: "Trace — Pipeline Capability | Translyx", description },
};

const faqs = [
  { q: "Can we use Trace today?", a: "No. Trace is under evaluation. It has not been launched and is not available to customers. We are happy to talk through how it works and how an evaluation could be set up." },
  { q: "Is Trace approved by a regulator?", a: "No. Trace is designed to help teams organise evidence with the discipline that formal submissions need. It does not claim or imply endorsement by the FDA, EMA, Medsafe or anyone else, and every output shows its limits." },
  { q: "Where would our data be held?", a: "Trace is being designed with New Zealand and regional data residency in mind. Planned exports include SAS and R compatible files, and audit logs. Contact us about your specific requirements." },
  { q: "What is the difference between the manual groups and the synthetic one?", a: "Specialists enter the manual treatment and control groups as benchmarks. The synthetic group is a statistical construction that a person must review. Trace keeps all three side by side so they can be compared." },
];

export default function TracePage() {
  return (
    <>
      <JsonLd
        data={{
          // A WebPage, not a SoftwareApplication: Trace is not a launched product.
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Trace — Translyx pipeline capability",
          url: `${siteConfig.url}/pipeline/trace`,
          description,
          isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Pipeline", item: `${siteConfig.url}/pipeline` },
              { "@type": "ListItem", position: 3, name: "Trace", item: `${siteConfig.url}/pipeline/trace` },
            ],
          },
          mainEntity: { "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        }}
      />
      <PageHero
        title="Evidence a reviewer can follow."
        lead={<p>Trace helps clinical study teams build a synthetic control arm: a comparison group made from existing data. A person reviews it before any result is produced.</p>}
        primary={{ label: "Discuss Trace", href: "/contact?topic=pipeline" }}
        secondary={{ label: "All research areas", href: "/pipeline" }}
        note={<p><strong className="font-semibold text-ink">Under evaluation.</strong> Trace is not a launched product and is not available to customers.</p>}
      />

      <Section id="workflow" title="Eight steps, with a stop in the middle" tone="soft" lead={<p>Nothing is generated until a reviewer signs off step six.</p>}>
        <Steps
          items={[
            { icon: "record", title: "Start", body: "Open a structured project for one clinical question." },
            { icon: "missing", title: "Define the question", body: "Set the population and the key measures." },
            { icon: "find", title: "Find comparisons", body: "Look for similar past and real-world datasets." },
            { icon: "policy", title: "Test the data", body: "Check each dataset for quality, coverage and fit." },
            { icon: "people", title: "Build the groups", body: "Specialists review treatment and control groups." },
            { icon: "approve", title: "Review and sign off", body: "Diagnostics are run and a person approves the work." },
            { icon: "chart", title: "Analyse", body: "Produce the reviewed analysis, with its sources shown." },
            { icon: "cube", title: "Package", body: "Export methods, limits and sources together." },
          ]}
        />
      </Section>

      <Section id="comparison" title="Three groups, side by side" lead={<p>The synthetic group never replaces the specialist benchmarks. They stay visible together.</p>}>
        <IconGrid
          items={[
            { icon: "clinician", title: "Manual treatment group", body: "Entered by specialists and reviewed before anything is generated." },
            { icon: "people", title: "Manual control group", body: "A specialist benchmark, used to test whether the comparison holds." },
            { icon: "models", title: "Synthetic group", body: "A statistical construction, tied to its checks, sources and limits." },
          ]}
        />
      </Section>

      <Section id="governance" tone="ink" layout="split" title="Built for an audit trail">
        <RuleList
          tone="dark"
          items={[
            { title: "Sign-off comes first", body: "No synthetic analysis runs until a reviewer approves it." },
            { title: "Every source is linked", body: "Teams can follow how evidence, groups and results connect." },
            { title: "Limits stay visible", body: "Assumptions appear on the output. They are not hidden behind it." },
            { title: "One complete package", body: "Methods, decisions and sources travel with the result." },
          ]}
        />
      </Section>

      <Section id="scope" title="What Trace does, and does not do">
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          <div>
            <h3 className="mb-5 text-[1.375rem] font-semibold tracking-[-0.02em]">It does</h3>
            <CheckList items={["Require sign-off before analysis", "Compare manual treatment and control groups", "Show where every output came from", "State limits on every output", "Keep an audit trail across all stages", "Organise work for a submission"]} />
          </div>
          <div>
            <h3 className="mb-5 text-[1.375rem] font-semibold tracking-[-0.02em]">It does not</h3>
            <CheckList no items={["Submit to a regulator automatically", "Imply FDA, EMA or Medsafe endorsement", "Produce results without a reviewer", "Store outside patient data", "Guarantee that a regulator will accept the work"]} />
          </div>
        </div>
      </Section>

      <Section id="who" title="Who it is for" tone="soft">
        <IconGrid
          columns={4}
          items={[
            { icon: "flask", title: "Biotech and pharma", body: "Teams reviewing evidence." },
            { icon: "link", title: "CROs", body: "Teams running reviewed trial work." },
            { icon: "bank", title: "Universities", body: "Groups that need a sound method." },
            { icon: "record", title: "Trial offices", body: "Teams preparing submissions." },
          ]}
        />
      </Section>

      <Section id="faq" layout="split" title="Common questions">
        <Faq items={faqs} />
      </Section>

      <ClosingCta title="Walk through Trace with our team." primary={{ label: "Discuss Trace", href: "/contact?topic=pipeline" }} />
    </>
  );
}
