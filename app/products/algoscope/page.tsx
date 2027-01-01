import Image from "next/image";

import { CheckList, ClosingCta, IconGrid, Notice, PageHero, RuleList, Section, Steps } from "@/components/site/blocks";
import { WidePicture } from "@/components/site/MediaPair";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { getProduct } from "@/config/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Algoscope — Surgery-to-Pathology Workflow Automation",
  description:
    "Algoscope is a partner product Translyx is bringing to New Zealand — AI-powered workflow automation, computer vision, 3D modelling, and traceability across surgery-to-pathology pathways for operating rooms and pathology laboratories.",
  path: "/products/algoscope",
  keywords: [
    "Algoscope",
    "Algoscope New Zealand",
    "surgery-to-pathology workflow automation",
    "pathology traceability",
    "pre-analytical workflow optimisation",
    "sample traceability",
    "computer vision pathology",
    "anatomopathology tools",
  ],
});

/* Drawn from Algoscope's public materials (checked June 2026), with dates as they publish them. */
const milestones = [
  { title: "December 2024", body: "CytologIA data challenge on AI in cytology, with GFHC and the Health Data Hub" },
  { title: "November 2024", body: "Partnership with Xpath Groupe, and a showcase at Carrefour Pathologie" },
  { title: "October 2024", body: "Featured in the AWS HealthDataCon “Unicorn Tank”" },
  { title: "September 2024", body: "Attended the 36th European Congress of Pathology" },
  { title: "June 2023", body: "ISO 13485:2016 certification" },
  { title: "May 2023", body: "Joined the Business France Next French Healthcare programme" },
];

const modules = [
  {
    name: "AccessPath",
    body: "Turns paper request forms into checked digital records, from reception to the lab bench.",
    image: { src: "/images/partners/algoscope-accesspath.webp", width: 1024, height: 675, alt: "AccessPath screen showing four scanned vials linked to one case" },
    points: ["Scans forms and reads the data", "A person checks and corrects each field", "Links every vial to its case", "Runs on site and works with any lab system"],
    href: "https://www.algoscope.fr/accessioning/",
  },
  {
    name: "VoxelPath",
    body: "A workstation that photographs, measures and weighs specimens as they are examined.",
    image: { src: "/images/partners/algoscope-voxelpath.webp", width: 768, height: 597, alt: "VoxelPath workstation with two imaging arms and a specimen on screen" },
    points: ["Measures and weighs automatically", "Takes 2D and 3D images", "A person confirms each result", "Time-stamps every step"],
    href: "https://www.algoscope.fr/voxelpath/",
  },
];

export default function AlgoscopePage() {
  const claim = getProduct("algoscope")?.claims?.[0];
  return (
    <>
      <PageHero
        title="Follow every sample, from surgery to slide."
        lead={<p>Algoscope uses cameras, 3D imaging and automation to record each specimen’s journey from the operating room to the pathology lab.</p>}
        primary={{ label: "Discuss Algoscope", href: "/contact?topic=algoscope" }}
        secondary={{ label: "Visit Algoscope", href: "https://www.algoscope.fr", external: true }}
        note={<p>Translyx and Algoscope are finalising a partnership for New Zealand.</p>}
      >
        <WidePicture src="/images/partners/algoscope-voxelpath.webp" width={768} height={597} alt="Algoscope VoxelPath workstation for examining specimens" caption="VoxelPath workstation. Image: Algoscope." position="50% 30%" />
      </PageHero>

      <Section id="problem" title="Where paper handovers go wrong">
        <IconGrid
          items={[
            { icon: "link", title: "Manual handover", body: "Each paper step is a chance for the record to drift from the specimen." },
            { icon: "models", title: "Scattered records", body: "Surgery, specimen and lab details often sit in separate systems." },
            { icon: "missing", title: "Inconsistent steps", body: "Labelling and handling vary, and early-stage errors carry through." },
          ]}
        />
      </Section>

      <Section id="journey" title="One record, five stages" tone="soft">
        <Steps
          items={[
            { icon: "hospital", title: "Operating room", body: "The specimen is captured and identified." },
            { icon: "record", title: "Paperwork", body: "Its details are recorded and checked." },
            { icon: "link", title: "Transport", body: "The record stays with the sample on the way." },
            { icon: "tube", title: "Lab reception", body: "Forms and vials are scanned and matched." },
            { icon: "slide", title: "Pathology", body: "The full trail is there when the case is reported." },
          ]}
        />
      </Section>

      <Section id="modules" title="Two products, one trail">
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-2">
          {modules.map((m) => (
            <article key={m.name}>
              <Image {...m.image} alt={m.image.alt} sizes="(min-width: 1024px) 50vw, 100vw" className="h-[260px] w-full rounded-[14px] bg-brand-soft object-contain p-5 sm:h-[360px]" />
              <h3 className="mt-6 text-[1.75rem] font-semibold tracking-[-0.025em]">{m.name}</h3>
              <p className="mb-5 mt-2 text-[1.125rem] text-ink-body">{m.body}</p>
              <CheckList items={m.points} />
              <a href={m.href} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: "text", className: "mt-4" })}>
                More from Algoscope<span className="sr-only"> about {m.name} (opens in a new tab)</span>
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="company"
        tone="ink"
        layout="split"
        title="Built by clinicians and engineers"
        lead={
          <>
            <p>Algoscope was founded in France by a pathologist, a clinical pathologist and an engineer, and grew out of doctoral research.</p>
            {claim && (
              <p>
                {claim.text}{" "}
                <a href={claim.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4">
                  Source: {claim.attribution}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            )}
          </>
        }
      >
        <RuleList tone="dark" items={milestones} />
        <p className="mt-4 text-[0.9375rem] text-brand-tint">Milestones as published by Algoscope.</p>
      </Section>

      <div className="mx-auto max-w-site px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <Notice title="Our role, and regulatory status">
          <p>
            Algoscope owns and develops its products. Translyx does not. We are helping New Zealand and Oceania organisations
            evaluate them while the partnership is finalised.
          </p>
          <p>
            Please confirm regulatory status, intended use and local requirements with Algoscope and the relevant authorities.
            Translyx does not claim any regulatory endorsement for Algoscope products.
          </p>
        </Notice>
      </div>

      <ClosingCta title="Follow one sample through your hospital with us." primary={{ label: "Discuss Algoscope", href: "/contact?topic=algoscope" }} secondary={{ label: "All partner products", href: "/products" }} />
    </>
  );
}
