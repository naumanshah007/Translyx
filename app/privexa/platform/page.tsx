import Link from "next/link";

import { PrivexaSubnav } from "@/components/privexa/Chrome";
import { StatusBadge } from "@/components/privexa/ui";
import { ClosingCta, FlowStrip, IconGrid, PageHero, Section } from "@/components/site/blocks";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privexa Platform & API — Embedded AI Privacy",
  description:
    "Embed the Privexa privacy boundary inside your platform. A privacy API and service for digital pathology platforms, healthcare software, enterprise AI applications, research platforms and SaaS vendors.",
  path: "/privexa/platform",
  keywords: ["privacy API", "embedded AI privacy", "secure AI gateway API", "OEM privacy layer", "healthcare AI privacy"],
});

export default function PlatformPage() {
  return (
    <>
      <PrivexaSubnav />
      <PageHero
        title="Add AI to your product, with privacy built in."
        lead={<p>The Privexa API protects your customers’ private details before your software calls an AI model.</p>}
        primary={{ label: "Discuss an integration", href: "/privexa/demo?interest=platform" }}
        note={<p>Available on request.</p>}
      >
        <FlowStrip
          label="How a request moves"
          items={[
            { title: "Your software", body: "Sends text, documents, images or slides to Privexa." },
            { title: "Privexa", body: "Finds and protects private details, following your customer’s rules." },
            { title: "Any approved AI", body: "Gets only the protected version. The real details go back in before your user sees the answer." },
          ]}
        />
      </PageHero>

      <Section id="models" title="Four ways to work with us" lead={<p>Scope, service levels and commercial terms are agreed with each partner.</p>}>
        <IconGrid
          columns={4}
          items={[
            { icon: "api", title: "Use the API", body: "Call Privexa from your own services." },
            { icon: "cube", title: "Build it in", body: "Make protection a step in your product’s workflow." },
            { icon: "link", title: "Offer it as yours", body: "Provide Privexa under your own brand, by agreement." },
            { icon: "server", title: "Run it beside yours", body: "Deploy Privexa privately, next to your platform." },
          ]}
        />
      </Section>

      <Section
        id="business-apps"
        layout="split"
        title="A layer between your business apps and AI"
        lead={<StatusBadge status="technical" />}
      >
        <p className="max-w-[60ch] text-[1.1875rem] leading-relaxed text-ink-body">
          Privexa Shield adds a check before AI is used. Your app sends it a draft, gets back a masked version, and passes that on
          only after someone approves it. The same pilot includes an agent for Microsoft 365 Copilot and Teams.
        </p>
        <Link href="/privexa/microsoft-365" className={buttonStyles({ variant: "text", className: "mt-4" })}>
          Privexa for Microsoft 365
        </Link>
      </Section>

      <Section id="who" title="Made for software that holds sensitive data" tone="soft">
        <IconGrid
          columns={5}
          items={[
            { icon: "slide", title: "Digital pathology" },
            { icon: "hospital", title: "Healthcare software" },
            { icon: "chat", title: "Workplace AI tools" },
            { icon: "flask", title: "Research platforms" },
            { icon: "cloud", title: "Online software vendors" },
          ]}
        />
      </Section>

      <ClosingCta
        title="Let’s look at your integration together."
        body="Tell us what your product does and which data it handles. We usually reply within two business days."
        primary={{ label: "Discuss an integration", href: "/privexa/demo?interest=platform" }}
        secondary={{ label: "Deployment options", href: "/privexa/deployment" }}
      />
    </>
  );
}
