import { PrivexaSubnav } from "@/components/privexa/Chrome";
import { CheckList, ClosingCta, IconGrid, PageHero, Section } from "@/components/site/blocks";
import { deploymentModels } from "@/config/privexa";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privexa Deployment — Hosted, Private Cloud and On-Premises",
  description:
    "Deploy Privexa where your policy requires: managed, private cloud, on-premises or restricted environments, with customer-specific provider and policy configuration.",
  path: "/privexa/deployment",
  keywords: ["private AI deployment", "on-premises AI privacy", "sovereign AI", "private AI workflows"],
});

const icons = ["cloud", "lock", "server", "key"] as const;

export default function DeploymentPage() {
  return (
    <>
      <PrivexaSubnav />
      <PageHero
        title="Run it where your data has to stay."
        lead={<p>Rules about where data can live differ between organisations and countries. Privexa is designed to run where yours says it must.</p>}
        primary={{ label: "Plan a deployment", href: "/privexa/demo" }}
      />

      <section aria-label="Deployment options" className="bg-brand-soft py-16 lg:py-24">
        <div className="mx-auto max-w-site px-4 sm:px-6 lg:px-8">
          <IconGrid as="h2" columns={4} items={deploymentModels.map((m, i) => ({ icon: icons[i], title: m.title, body: m.body }))} />
        </div>
      </section>

      <Section
        id="stack"
        layout="split"
        title="What gets installed"
        lead={<p>Privexa is being built as a set of containers, set up for each customer. Your rules and approved models stay under your control.</p>}
      >
        <CheckList
          columns
          items={["The Privexa application", "A database", "A Redis cache", "File storage", "Privacy services", "Your own rules and approved AI models"]}
        />
      </Section>

      <Section id="scope" tone="ink" title="We’ll tell you what is ready" lead={<p className="text-[1.375rem] leading-snug">Not every option has been proven at full production scale for every part of Privexa. Before you commit, we agree the environment, the parts you need, the AI models, the amount of data and how we will test it.</p>} />

      <ClosingCta
        title="Plan a deployment around your rules."
        secondary={{ label: "Trust and product status", href: "/trust" }}
      />
    </>
  );
}
