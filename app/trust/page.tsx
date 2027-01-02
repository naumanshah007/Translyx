import { PrivexaSubnav } from "@/components/privexa/Chrome";
import { StatusTable } from "@/components/privexa/StatusTable";
import { StatusBadge } from "@/components/privexa/ui";
import { CheckList, ClosingCta, PageHero, RuleList, Section } from "@/components/site/blocks";
import { statusMeta, trustControls, type CapabilityStatus } from "@/config/privexa";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Trust & Product Status — Privexa",
  description:
    "What Privexa is designed to do, current product status by capability, privacy architecture, provider handling, human review, WSI validation status and responsible claims.",
  path: "/trust",
});

const statuses = Object.keys(statusMeta) as CapabilityStatus[];

export default function TrustPage() {
  return (
    <>
      <PrivexaSubnav />
      <PageHero
        title="What works today, and what is still being tested."
        lead={<p>You should know exactly where each part of Privexa stands before you rely on it. This page tells you.</p>}
        primary={{ label: "Request a demo", href: "/privexa/demo" }}
      />

      <Section id="status" title="Status of every part" tone="soft">
        <dl className="mb-12 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {statuses.map((s) => (
            <div key={s}>
              <dt className="text-[1.0625rem]"><StatusBadge status={s} className="font-semibold" /></dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-body">{statusMeta[s].description}</dd>
            </div>
          ))}
        </dl>
        <StatusTable />
      </Section>

      <Section
        id="controls"
        layout="split"
        title="How Privexa protects information"
        lead={<p>It applies your privacy rules before anything reaches an AI model, keeps enough meaning for the task, and records what left.</p>}
      >
        <RuleList items={trustControls} />
      </Section>

      <Section id="details" layout="split" title="The details people ask about">
        <RuleList
          items={[
            { title: "AI providers", body: "Your organisation approves each provider and model, and the server enforces it. Privexa can currently be set up with OpenAI, Anthropic Claude and Google Gemini models. Private models are a planned direction." },
            { title: "Human review", body: "Images and slides include a review step. Results that matter, such as clinical notes and protected slides, are designed to be checked by a person before release." },
            { title: "Pathology slides", body: "This feature is built and in extended validation. Each evaluation confirms file formats, speed and the review process using your own slides." },
            { title: "Where it runs", body: "Hosted, private cloud, on-premises and restricted setups are scoped for each customer. Not every option has been proven at full production scale for every part." },
            { title: "Microsoft 365", body: "Privexa Shield is a technical pilot that has only used made-up data. It checks drafts sent through its own agent. It does not cover ordinary Copilot chats, email or files." },
            { title: "Signing in", body: "Privexa Chat can use your organisation’s own sign-in service, such as Microsoft Entra ID, Okta or Google Workspace." },
            { title: "Records", body: "Each AI request is recorded against the exact protected version, model and workflow that was approved." },
            { title: "Security testing", body: "Security testing is part of how we build Privexa. We share its scope and results directly with organisations during an evaluation." },
          ]}
        />
      </Section>

      <Section id="claims" tone="ink" title="What we do not claim">
        <CheckList
          no
          columns
          items={[
            "Perfect privacy, or that nothing can ever leak",
            "Automatic detection of a patient’s identity from tissue itself",
            "Automatic compliance with any law. That depends on your setup and your rules",
            "Support for every pathology slide format",
            "Protection for messages typed straight into Copilot, Teams or other Microsoft apps",
            "Any approval or certification we do not hold",
            "That every part is in production in every environment",
          ]}
        />
      </Section>

      <ClosingCta title="Ask us the hard questions." secondary={{ label: "Contact us", href: "/contact" }} />
    </>
  );
}
