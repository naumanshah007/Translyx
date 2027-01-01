import { PrivexaSubnav } from "@/components/privexa/Chrome";
import { SlideDemo } from "@/components/privexa/SlideDemo";
import { CheckList, ClosingCta, IconGrid, PageHero, Section, SplitStage, Steps } from "@/components/site/blocks";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privexa WSI — Privacy Controls for Digital Pathology",
  description:
    "Privexa whole-slide image privacy: protect slide labels, macro images, thumbnails and identifying metadata while preserving the pathology workflow. Developed capability under validation.",
  path: "/privexa/wsi",
  keywords: ["WSI privacy", "whole-slide image anonymisation", "digital pathology privacy", "pathology slide de-identification"],
});

export default function WsiPage() {
  return (
    <>
      <PrivexaSubnav />
      <PageHero
        title="See the tissue, not the name."
        lead={<p>Privexa covers the parts of a digital pathology slide that identify a person, so slides can be shared for research, teaching and AI.</p>}
        primary={{ label: "Discuss an evaluation", href: "/privexa/demo?interest=wsi" }}
        note={<p><strong className="font-semibold text-ink">Under validation.</strong> This feature is built and going through extended testing. We confirm file formats and speed in each evaluation.</p>}
      >
        <SplitStage caption="Made-up details. The tissue picture is an illustration.">
          <SlideDemo />
        </SplitStage>
      </PageHero>

      <Section
        id="why"
        layout="split"
        title="A slide is more than tissue"
        lead={<p>A digital slide is a huge image with smaller images and file details attached. A person’s identity rarely sits in the tissue. It sits around it.</p>}
      >
        <p className="max-w-[60ch] text-[1.375rem] leading-snug tracking-[-0.01em]">
          When we tested general text-detection tools on tissue, they raised many false alarms and risked damaging the image.
          So Privexa goes straight to the places identity is known to hide, and a person checks the rest.
        </p>
      </Section>

      <Section id="anatomy" title="The five places Privexa protects" tone="soft">
        <IconGrid
          columns={5}
          items={[
            { icon: "slide", title: "Slide label", body: "Names, lab numbers and barcodes, printed or handwritten." },
            { icon: "image", title: "Overview photo", body: "The picture of the whole glass slide often shows the label too." },
            { icon: "find", title: "Small preview", body: "Built-in thumbnails can repeat the label at a smaller size." },
            { icon: "record", title: "Hidden file details", body: "Patient, case, operator or scanner information." },
            { icon: "clinician", title: "Anything you add", body: "A reviewer can mark more areas, such as pen marks on the glass." },
          ]}
        />
      </Section>

      <Section id="process" title="Nothing leaves until a person says so">
        <Steps
          items={[
            { icon: "protect", title: "Cover", body: "Privexa makes a new, protected copy. Your original is not changed." },
            { icon: "clinician", title: "Check", body: "A reviewer opens the slide, sees what is covered and can cover more." },
            { icon: "approve", title: "Approve", body: "Approval applies to that exact copy. Any change needs a new approval." },
          ]}
        />
      </Section>

      <Section id="tech" layout="split" title="Built for very large images" lead={<p>Privexa is not a medical device and does not diagnose.</p>}>
        <CheckList
          columns
          items={[
            "Handles multi-gigapixel slides in tiles",
            "Reads slides through OpenSlide-compatible software",
            "Keeps protected copies separate from originals",
            "Reviews slides in the browser",
            "Connects to AI, research and partner systems through the Privexa API",
            "Can run inside infrastructure you control",
          ]}
        />
      </Section>

      <ClosingCta
        title="Test it on your own slides."
        body="We plan each evaluation around your scanner formats, how you label slides, and where the software needs to run."
        primary={{ label: "Discuss an evaluation", href: "/privexa/demo?interest=wsi" }}
      />
    </>
  );
}
