import Link from "next/link";

import { PrivexaSubnav } from "@/components/privexa/Chrome";
import { SeparateProducts } from "@/components/privexa/SeparateProducts";
import { StatusBadge } from "@/components/privexa/ui";
import { VideoGallery } from "@/components/privexa/VideoGallery";
import { WhatAISees } from "@/components/privexa/WhatAISees";
import { ClosingCta, IconGrid, JsonLd, PageHero, Preview, RuleList, Section, SplitStage, Steps } from "@/components/site/blocks";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { deploymentModels, privexaLoginUrl, privexaTagline, providers, trustControls } from "@/config/privexa";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

const description =
  "Privexa, a Translyx platform, is a privacy-preserving control boundary for enterprise AI — minimum disclosure, semantic utility and organisation-owned policy across text, documents, images, whole-slide pathology and audio.";

export const metadata = pageMetadata({
  title: `Privexa — ${privexaTagline}`,
  description,
  path: "/privexa",
  keywords: [
    "Privexa",
    "enterprise AI privacy",
    "privacy-preserving AI",
    "secure AI gateway",
    "AI data protection",
    "AI governance",
    "protected RAG",
    "sensitive data and LLMs",
    "WSI privacy",
  ],
});

export default function PrivexaPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Privexa",
          applicationCategory: "SecurityApplication",
          description,
          url: `${siteConfig.url}/privexa`,
          sameAs: [privexaLoginUrl].filter(Boolean),
          brand: { "@type": "Brand", name: "Privexa" },
          publisher: { "@type": "Organization", name: siteConfig.companyName, url: siteConfig.url },
        }}
      />
      <PrivexaSubnav />

      <PageHero
        title="Use powerful AI. Keep private details private."
        lead={<p>Privexa sits between your people and the AI they use. It swaps out private details before a request leaves, then puts them back in the answer.</p>}
        primary={{ label: "Request a demo", href: "/privexa/demo" }}
        secondary={{ label: "Watch a video", href: "#videos" }}
      >
        <SplitStage caption="Illustration with made-up data.">
          <Preview
            priority
            src="/images/previews/privexa-overview.webp"
            alt="Illustrated Privexa dashboard showing today's requests, the private details kept in, and items waiting for approval"
          />
        </SplitStage>
      </PageHero>

      <Section
        id="see"
        title="See what the AI sees"
        lead={<p>Switch each type of detail on or off. The AI still understands the request, because “Person 1” stays “Person 1” throughout.</p>}
      >
        <WhatAISees />
      </Section>

      <Section id="how" title="Five steps, on every request" tone="soft">
        <Steps
          items={[
            { icon: "find", title: "Find", body: "Spot names, numbers and anything else your rules cover." },
            { icon: "protect", title: "Protect", body: "Swap each one for a stand-in the AI can still follow." },
            { icon: "approve", title: "Approve", body: "Send only the protected version, only to an approved model." },
            { icon: "restore", title: "Restore", body: "Put the real details back, for authorised people only." },
            { icon: "record", title: "Record", body: "Keep proof of what was sent, where and when." },
          ]}
        />
      </Section>

      <Section id="why" title="Banning AI rarely works. Controlling it does." lead={<p>People already use AI to get work done. Blanket bans tend to push that use into tools nobody can see. Privexa gives them a controlled way to do it.</p>}>
        <IconGrid
          items={[
            { icon: "protect", title: "Share the minimum", body: "If the AI does not need a detail to do the task, the detail does not leave." },
            { icon: "models", title: "Keep the meaning", body: "Roles and relationships are kept, so answers stay useful." },
            { icon: "policy", title: "Set your own rules", body: "Your organisation decides what is private. The AI company does not." },
          ]}
        />
      </Section>

      <Section
        id="modules"
        tone="soft"
        title="Use all of Privexa, or just the part you need"
        lead={
          <p>
            One platform brings everything together. Each part is also built as its own product, with its own sign-in.{" "}
            <Link href="/trust" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              See the status of every feature
            </Link>
          </p>
        }
      >
        <SeparateProducts />
      </Section>

      <Section
        id="microsoft-365"
        layout="split"
        title="A private check for Microsoft 365"
        lead={<StatusBadge status="technical" />}
      >
        <p className="max-w-[60ch] text-[1.375rem] leading-snug tracking-[-0.01em]">
          Check a draft in your own workspace first. Then use its masked version through a Privexa agent in Copilot or Teams,
          and send it to your own Azure OpenAI only when you approve.
        </p>
        <Link href="/privexa/microsoft-365" className={buttonStyles({ variant: "text", className: "mt-5" })}>
          How it works with Microsoft 365
        </Link>
      </Section>

      <Section
        id="controls"
        tone="ink"
        layout="split"
        title="Proof, not promises"
        lead={
          <>
            <p>No system can honestly promise that nothing will ever leak. Privexa is built to share as little as possible, stop when it is unsure, and show you what was sent.</p>
            <p>
              <Link href="/trust" className="font-semibold text-white underline underline-offset-4 hover:text-leaf-bright">Read about trust and product status</Link>
            </p>
          </>
        }
      >
        <RuleList tone="dark" items={trustControls} />
      </Section>

      <Section
        id="models"
        layout="split"
        title="Your choice of AI, in your choice of place"
        lead={<p>Change AI models without rebuilding your privacy rules. Each deployment is scoped with you before you commit.</p>}
      >
        <IconGrid
          columns={2}
          items={deploymentModels.map((m, i) => ({ icon: (["cloud", "lock", "server", "key"] as const)[i], title: m.title, body: m.body }))}
        />
        <p className="mt-12 border-t border-brand-line pt-6 text-ink-body">
          <strong className="font-semibold text-ink">AI models:</strong> {providers.slice(0, 3).join(", ")}. Private models are a planned direction. Each
          organisation approves its own list. Trademarks belong to their owners, and no endorsement is implied.{" "}
          <Link href="/privexa/deployment" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">See deployment options</Link>
        </p>
      </Section>

      <Section id="videos" title="Watch how it works">
        {/* Older links point at #see-it */}
        <span id="see-it" className="sr-only" />
        <VideoGallery />
      </Section>

      <ClosingCta
        title="Bring one real task. We’ll show you what the AI would see."
        secondary={{ label: "Ask about a trial", href: "/privexa/demo?interest=trial" }}
      />
    </>
  );
}
