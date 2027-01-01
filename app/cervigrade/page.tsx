import type { Metadata } from "next";

import { CheckList, ClosingCta, IconGrid, JsonLd, Notice, PageHero, Preview, RuleList, Section, SplitStage, Steps } from "@/components/site/blocks";
import { cervigradeDemoUrl, cervigradeEnquiryHref } from "@/config/cervigrade";
import { siteConfig } from "@/config/site";

const title = "CerviGrade — Governed Cervical Screening Decision Support";
const description =
  "CerviGrade by Translyx turns cervical screening and referral information into provisional, guideline-aligned recommendations with data-quality checks, clinician review and source-to-decision traceability. Under clinical validation; demo available.";

// OG/Twitter image comes from app/cervigrade/opengraph-image.tsx (file convention).
export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "CerviGrade",
    "cervical screening decision support",
    "cervical screening software",
    "governed clinical decision support",
    "cervical referral grading",
    "HPV primary screening pathways",
    "screening data quality",
    "clinical decision traceability",
    "Translyx",
  ],
  alternates: { canonical: "/cervigrade" },
  openGraph: { title: `${title} | Translyx`, description, url: `${siteConfig.url}/cervigrade`, siteName: siteConfig.name, type: "website" },
  twitter: { card: "summary_large_image", title: `${title} | Translyx`, description },
};

export default function CerviGradePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "CerviGrade",
          applicationCategory: "HealthApplication",
          description,
          url: `${siteConfig.url}/cervigrade`,
          publisher: { "@type": "Organization", name: siteConfig.companyName, url: siteConfig.url },
        }}
      />

      <PageHero
        title="Clear screening decisions, made by clinicians."
        lead={<p>CerviGrade checks the facts behind a cervical screening case, follows published guidance, and shows its reasoning. A clinician makes the decision.</p>}
        primary={{ label: "Open the demo", href: cervigradeDemoUrl, external: true }}
        secondary={{ label: "Discuss an evaluation", href: cervigradeEnquiryHref }}
        note={
          <p>
            <strong className="font-semibold text-ink">Under clinical validation.</strong> Recommendations are provisional and
            must be reviewed by an authorised clinician. Not a certified medical device.
          </p>
        }
      >
        <SplitStage tone="green" caption="Illustration with synthetic cases.">
          <Preview
            priority
            src="/images/previews/cervigrade-review.webp"
            alt="Illustrated CerviGrade review screen showing a provisional recommendation, the steps behind it, and the clinician's decision buttons"
          />
        </SplitStage>
      </PageHero>

      <Section
        id="problem"
        layout="split"
        title="One missing fact can change the right pathway"
        lead={<p>Screening and referral decisions depend on many facts at once. CerviGrade brings them together. It does not replace clinical judgement.</p>}
      >
        <CheckList
          columns
          items={[
            "Current HPV and cytology results",
            "Past screening history",
            "Past treatment",
            "Symptoms",
            "Immune status",
            "Cervix status, such as after a hysterectomy",
            "Timing of follow-up",
            "Whether the information is complete",
          ]}
        />
      </Section>

      <Section id="workflow" title="From information to a recorded decision" tone="soft">
        <Steps
          items={[
            { icon: "record", title: "Add the case", body: "Upload referral, lab and history data in bulk, or enter one case." },
            { icon: "missing", title: "Check the facts", body: "Missing, conflicting or unclear facts are flagged first." },
            { icon: "pathway", title: "Follow the guidance", body: "A fixed, versioned set of rules works through the pathway." },
            { icon: "find", title: "See the reasoning", body: "You get a provisional recommendation with every step shown." },
            { icon: "clinician", title: "Decide", body: "A clinician accepts, overrides, defers or rejects it." },
          ]}
        />
      </Section>

      <Section
        id="data-quality"
        title="It tells you when it does not know"
        lead={<p>A recommendation is only as good as the facts behind it. CerviGrade checks those facts first, and says so plainly when they fall short.</p>}
      >
        <IconGrid
          items={[
            { icon: "missing", title: "Missing", body: "A fact the pathway needs has not been supplied." },
            { icon: "link", title: "Conflicting", body: "Two sources or fields disagree." },
            { icon: "find", title: "Not enough", body: "The facts are there, but cannot safely settle the next step." },
          ]}
        />
      </Section>

      <Section
        id="traceability"
        tone="ink"
        layout="split"
        title="Trace any recommendation back to its source"
        lead={<p>Every case keeps its own record, so it can be checked, questioned and explained later.</p>}
      >
        <RuleList
          tone="dark"
          items={[
            { title: "Source", body: "The record, file and row each fact came from" },
            { title: "Facts used", body: "The exact facts the rules looked at" },
            { title: "Path taken", body: "Each step, in order" },
            { title: "Guidance", body: "The published figure or table the path follows" },
            { title: "Recommendation", body: "The provisional result and the version of the rules" },
            { title: "Decision", body: "Who reviewed it, what they decided, when, and why if they overrode it" },
          ]}
        />
      </Section>

      <Section
        id="pathways"
        title="Based on published New Zealand guidance"
        lead={<p>The pathways come from New Zealand’s published HPV primary screening guidance, including its figures and tables.</p>}
      >
        <IconGrid
          columns={5}
          items={[
            { icon: "approve", title: "HPV screening", body: "First-line screening pathways." },
            { icon: "hospital", title: "Referral", body: "When results lead to colposcopy, and why." },
            { icon: "restore", title: "Recall", body: "Routine and early return times." },
            { icon: "record", title: "After treatment", body: "Past treatment and test of cure." },
            { icon: "chart", title: "Surveillance", body: "For people outside routine recall." },
          ]}
        />
      </Section>

      <Section
        id="equity"
        layout="split"
        title="See who is being missed"
        lead={<p>Results can be viewed by ethnicity, using New Zealand’s standard approach, so gaps in outcomes or follow-up are not hidden in an average.</p>}
      >
        <p className="max-w-[58ch] text-[1.375rem] leading-snug tracking-[-0.01em]">
          CerviGrade makes patterns visible so teams can ask better questions and plan services. It does not remove inequity by
          itself, or guarantee equal outcomes.
        </p>
      </Section>

      <Section
        id="integration"
        tone="soft"
        layout="split"
        title="What it connects to today"
        lead={<p>CerviGrade is not connected to Health New Zealand systems. Any live connection would need formal approval from the organisation involved.</p>}
      >
        <RuleList
          items={[
            { title: "File upload, manual entry", body: "Working in the demo (CSV, Excel or JSON)" },
            { title: "HL7 v2", body: "Designed, not connected" },
            { title: "FHIR R4", body: "Designed, not connected" },
            { title: "Practice systems", body: "Designed, not connected" },
          ]}
        />
      </Section>

      <Section id="audience" layout="split" title="Made for the people who answer for the decision">
        <CheckList
          columns
          items={["Cervical screening programmes", "Referral grading teams", "Colposcopy services", "Clinical quality and governance teams", "Screening coordinators", "Service planners"]}
        />
      </Section>

      <div className="mx-auto max-w-site px-4 py-6 sm:px-6 lg:px-8">
        <Notice title="Before you use CerviGrade">
          <p>
            CerviGrade is being clinically evaluated. The current version is for evaluation and demonstration, not for making
            clinical decisions about real patients. Its recommendations are provisional, and it does not act on its own.
          </p>
          <p>
            The demo uses synthetic data only. CerviGrade is not a certified medical device. It follows published guidance but is
            not endorsed by Health New Zealand or the National Cervical Screening Programme.
          </p>
        </Notice>
      </div>

      <ClosingCta
        title="Try it with synthetic cases."
        body="Walk through the full review, from the facts to the final decision."
        primary={{ label: "Open the demo", href: cervigradeDemoUrl, external: true }}
        secondary={{ label: "Discuss an evaluation", href: cervigradeEnquiryHref }}
      />
    </>
  );
}
