import { ClosingCta, IconGrid, PageHero, Section } from "@/components/site/blocks";
import { pipelineCategories } from "@/config/pipeline";
import { pipelineCapabilities } from "@/config/pipelineCapabilities";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Diagnostic Innovation — Translyx Pipeline",
  description: `The ${siteConfig.companyName} pipeline — diagnostic innovation opportunities across AMR, sepsis, POCT, oncology, endocrine, cardiac, and precision medicine for New Zealand healthcare.`,
  path: "/pipeline",
  keywords: ["Translyx pipeline", "clinical AI capabilities", "diagnostic innovation New Zealand", "governed clinical AI", "diagnostic technology pipeline", "New Zealand healthcare"],
});

export default function PipelinePage() {
  const trace = pipelineCapabilities[0];
  return (
    <>
      <PageHero
        title="The next tests New Zealand needs."
        lead={<p>We look for diagnostic technology that has proved itself overseas, and work to bring it into local clinics and laboratories.</p>}
        primary={{ label: "Discuss an area", href: "/contact?topic=pipeline" }}
        note={<p>These are areas we are working on. They are not products you can buy from us today.</p>}
      />

      <Section id="diagnostic-innovation" title="Six areas we are working on" tone="soft">
        <IconGrid items={pipelineCategories.map((c) => ({ icon: c.icon, title: c.title, body: c.excerpt, href: `/pipeline/${c.slug}` }))} />
      </Section>

      <Section id="research" layout="split" title="In our own research" lead={<p>Early tools we are evaluating, with their limits stated from the start.</p>}>
        <IconGrid
          columns={2}
          items={[{ icon: "pathway", title: trace.title, body: "Helps clinical study teams build and review comparison groups, with a person signing off each key step.", meta: "Under evaluation", href: trace.href }]}
        />
      </Section>

      <ClosingCta
        title="Have a technology that belongs here?"
        body="If you make diagnostics and want to reach New Zealand and Oceania, we would like to hear from you."
        primary={{ label: "Become a partner", href: "/contact?topic=partner" }}
        secondary={{ label: "How we work with partners", href: "/partners" }}
      />
    </>
  );
}
