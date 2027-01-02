import { FounderPhoto } from "@/components/site/FounderPhoto";

import { ClosingCta, IconGrid, JsonLd, PageHero, RuleList, Section, container } from "@/components/site/blocks";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

const description = `Learn about ${siteConfig.companyName} — the Auckland-founded technology company behind Privexa, privacy-first enterprise AI, alongside digital pathology and diagnostic innovation.`;

export const metadata = pageMetadata({
  title: "About Translyx — Technology for Trusted AI and Diagnostics",
  description,
  path: "/company",
  keywords: ["about Translyx", "Translyx Limited", "Translyx Auckland", "Dr Ehsan Ullah", "New Zealand healthcare technology company", "clinical technology NZ", "Translyx founding"],
});

export default function CompanyPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Translyx",
          url: `${siteConfig.url}/company`,
          description,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Company", item: `${siteConfig.url}/company` },
            ],
          },
          mainEntity: {
            "@type": "Organization",
            name: siteConfig.companyName,
            url: siteConfig.url,
            foundingDate: "2025-12",
            foundingLocation: { "@type": "Place", name: "Auckland, New Zealand" },
            address: { "@type": "PostalAddress", addressLocality: "Auckland", addressCountry: "NZ" },
            email: siteConfig.company.email,
            founder: { "@type": "Person", name: "Dr Ehsan Ullah", jobTitle: "Founding Director" },
          },
        }}
      />
      <PageHero
        title="We help good technology earn trust in healthcare."
        lead={<p>From our base in Auckland, we bring proven diagnostic technology to the people who need it here. We also build our own software for sensitive work.</p>}
        primary={{ label: "Talk to us", href: "/contact" }}
      />

      <section id="leadership" aria-labelledby="lead-h" className="scroll-mt-20">
        <div className="grid bg-ink text-white lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[620px]">
            <FounderPhoto
              alt="Dr Ehsan Ullah speaking at a conference podium"
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover object-[50%_26%] lg:object-[50%_35%]"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:py-20 lg:pl-20 lg:pr-[max(2rem,calc((100vw-1360px)/2+2rem))]">
            <h2 id="lead-h" className="text-title font-semibold">Dr Ehsan Ullah</h2>
            <p className="mt-1 text-[1.125rem] font-semibold text-leaf-bright">Founding Director</p>
            <div className="mt-6 max-w-[56ch] space-y-4 text-[1.125rem] leading-relaxed text-brand-tint">
              <p>
                Ehsan is a physician scientist and healthcare entrepreneur in Auckland. He founded Translyx in December 2025 to
                bring better diagnostic technology to New Zealand.
              </p>
              <p>
                He has led work across clinical practice, laboratory medicine, specialised diagnostics and digital health. His aim
                is simple: turn good global ideas into tools that work in local clinics and labs.
              </p>
              <p>
                Our senior team brings more than 50 years of combined experience in diagnostics, pathology services and molecular
                testing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Section id="what-we-do" title="What we do">
        <IconGrid
          items={[
            { icon: "link", title: "Bring in proven technology", body: "Aiforia and Algoscope, made by our partners and supported by us.", href: "/partners" },
            { icon: "protect", title: "Build Privexa", body: "Lets organisations use AI while keeping private details protected.", href: "/privexa" },
            { icon: "pathway", title: "Build CerviGrade", body: "Supports cervical screening decisions. Under clinical validation.", href: "/cervigrade" },
          ]}
        />
      </Section>

      <Section
        id="how-we-work"
        tone="soft"
        layout="split"
        title="How we work"
        lead={<p>A new test or tool changes how clinicians decide, how labs run and how patients feel about their care. We plan for all three.</p>}
      >
        <RuleList
          items={[
            { title: "People decide", body: "AI can support clinical judgement. It does not replace it." },
            { title: "Limits are stated", body: "We say what each product does, what it does not do, and how ready it is." },
            { title: "No borrowed authority", body: "We never imply that a regulator has endorsed something when it has not." },
            { title: "Help that lasts", body: "Advice on choosing, testing, setting up and improving diagnostic technology, with training for your team." },
          ]}
        />
      </Section>

      <Section
        id="where"
        layout="split"
        title="Where we work"
        lead={<p>We are based in Auckland and work mainly in New Zealand.</p>}
      >
        <RuleList
          items={[
            { title: "New Zealand", body: "Our home, working with laboratories, hospitals and research centres" },
            { title: "Australia and the Pacific", body: "Planned expansion, including selected Pacific Island markets" },
            { title: "International", body: "A focus for Privexa, including the Gulf region" },
          ]}
        />
      </Section>

      <section aria-label="Company details" className={cn(container, "pb-10")}>
        <dl className="grid gap-x-10 gap-y-6 border-t-2 border-ink pt-7 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Company", "Translyx Limited, registered in New Zealand"],
            ["Founded", "December 2025"],
            ["Location", siteConfig.company.location],
            ["Email", siteConfig.company.email],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-ink-muted">{k}</dt>
              <dd className="mt-0.5 font-semibold">{k === "Email" ? <a href={`mailto:${v}`} className="text-brand underline underline-offset-4">{v}</a> : v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ClosingCta title="Let’s talk about what you need." primary={{ label: "Contact us", href: "/contact" }} secondary={{ label: "Become a partner", href: "/contact?topic=partner" }} />
    </>
  );
}
