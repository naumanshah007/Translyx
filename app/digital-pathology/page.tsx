import { Adoption } from "@/components/site/Adoption";
import { ClosingCta, PageHero, Section } from "@/components/site/blocks";
import { PartnerCards } from "@/components/site/PartnerCards";
import { SampleJourney } from "@/components/site/SampleJourney";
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
        secondary={{ label: "Follow one sample", href: "#journey" }}
      />

      <SampleJourney />

      <Section id="partners" title="Our partner products">
        <PartnerCards />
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
