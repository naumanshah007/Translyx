import { Adoption } from "@/components/site/Adoption";
import { ClosingCta, FlowStrip, IconGrid, PageHero, Section } from "@/components/site/blocks";
import { PartnerCards } from "@/components/site/PartnerCards";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Digital Pathology — Partner AI, Workflow Automation & Slide Privacy",
  description:
    "Translyx digital pathology: Aiforia AI-assisted pathology (authorised partner solution), Algoscope surgery-to-pathology workflow automation (partner product), and Privexa whole-slide image privacy.",
  path: "/digital-pathology",
  keywords: ["digital pathology AI", "Aiforia New Zealand", "Algoscope", "digital pathology privacy", "WSI privacy"],
});

export default function DigitalPathologyPage() {
  return (
    <>
      <PageHero
        title="Better pathology, from the operating room to the slide."
        lead={<p>We bring specialist pathology technology to New Zealand and Oceania, and add privacy protection when slides need to travel.</p>}
        primary={{ label: "Talk to us", href: "/contact" }}
      >
        <FlowStrip
          label="Where each product fits"
          items={[
            { title: "Algoscope", body: "Tracks the sample from surgery to the lab bench. Partnership being finalised." },
            { title: "Aiforia", body: "Helps pathologists read digital slides with AI. We are an authorised partner." },
            { title: "Privexa", body: "Covers a patient’s identity before a slide is shared. Under validation." },
          ]}
        />
      </PageHero>

      <Section id="partners" title="Our partner products">
        <PartnerCards />
      </Section>

      <Section
        id="privacy"
        layout="split"
        title="Share slides without sharing names"
        lead={<p>Privexa is our own platform. It is separate from the partner products, and works alongside them.</p>}
      >
        <IconGrid
          columns={2}
          items={[
            { icon: "slide", title: "Covers the label", body: "Plus the overview photo, preview and hidden file details.", href: "/privexa/wsi" },
            { icon: "clinician", title: "A person checks", body: "A reviewer approves the exact copy before it is released.", href: "/privexa/wsi#process" },
          ]}
        />
      </Section>

      <Adoption />

      <ClosingCta
        title="Tell us what your lab needs first."
        primary={{ label: "Talk to us", href: "/contact" }}
        secondary={{ label: "Evaluate slide privacy", href: "/privexa/demo?interest=wsi" }}
      />
    </>
  );
}
