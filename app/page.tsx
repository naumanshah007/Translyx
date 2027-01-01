import Image from "next/image";
import Link from "next/link";

import { BoundaryDemo } from "@/components/home/BoundaryDemo";
import { ClosingCta, IconGrid, Section, container } from "@/components/site/blocks";
import { PartnerCards } from "@/components/site/PartnerCards";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { cervigradeDemoUrl } from "@/config/cervigrade";
import { portfolio } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Translyx — Technology for Trusted AI, Diagnostics and Clinical Transformation",
  description:
    "Translyx is a New Zealand-founded technology company. Translyx builds Privexa (privacy-first enterprise AI) and CerviGrade (governed cervical screening decision support), and works with partner technologies in digital pathology and diagnostic innovation.",
  path: "/",
});

/** A product with its points on one side and a picture of it on the other. */
function ProductFeature({
  id,
  name,
  summary,
  points,
  image,
  flip,
  children,
}: {
  id: string;
  name: string;
  summary: string;
  points: { lead: string; rest: string }[];
  image: { src: string; alt: string };
  flip?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={cn(container, "grid items-center gap-10 lg:grid-cols-12 lg:gap-16")}>
      <div className={cn("lg:col-span-4", flip && "lg:order-2")}>
        <h2 id={id} className="text-product font-semibold">
          {name}
        </h2>
        <p className="mt-5 text-[1.25rem] leading-snug text-ink-body">{summary}</p>
        <ul className="mt-7 space-y-3">
          {points.map((p) => (
            <li key={p.lead} className="border-t border-brand-line pt-3">
              <strong className="font-semibold">{p.lead}</strong> {p.rest}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1">{children}</div>
      </div>
      <figure className={cn("min-w-0 lg:col-span-8", flip && "lg:order-1")}>
        <div className="overflow-hidden rounded-[14px] border border-brand-tint">
          {/* On phones the picture stays large and is cropped, so it remains readable */}
          <Image
            src={image.src}
            alt={image.alt}
            width={2160}
            height={1290}
            sizes="(min-width: 1024px) 840px, 720px"
            className="h-auto w-full max-w-none max-sm:w-[680px]"
          />
        </div>
        <figcaption className="mt-3 text-[0.9375rem] text-ink-muted">Illustration with made-up data.</figcaption>
      </figure>
    </section>
  );
}

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Translyx",
    url: siteConfig.url,
    description: siteConfig.description,
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <div className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className={cn(container, "grid items-end gap-x-16 gap-y-8 pb-12 pt-10 sm:pt-16 lg:grid-cols-12 lg:pb-16 lg:pt-[72px]")}>
        <h1 className="text-balance text-display font-semibold lg:col-span-8">AI you can trust with sensitive work.</h1>
        <div className="lg:col-span-4">
          <p className="text-[1.1875rem] leading-normal text-ink-body">
            We build Privexa, which protects private details before they reach an AI model, and CerviGrade, decision
            support for cervical screening. We also bring leading pathology technology to New Zealand.
          </p>
          <div className="mt-7 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/privexa/demo" className={buttonStyles({ size: "lg" })}>
              Request a demo
            </Link>
            <a href="#products" className={buttonStyles({ variant: "text" })}>
              See what we build
            </a>
          </div>
        </div>
      </section>

      <BoundaryDemo />

      <div id="products" className="scroll-mt-16 space-y-20 pt-20 lg:space-y-28 lg:pt-28">
        <ProductFeature
          id="privexa"
          name="Privexa"
          summary="Lets your people use AI without giving away more than the task needs."
          points={[
            { lead: "Works across", rest: "text, documents, images and audio." },
            { lead: "You choose", rest: "which AI models are approved." },
            { lead: "Every request is recorded,", rest: "so you can show exactly what left." },
          ]}
          image={{
            src: "/images/previews/privexa-overview.webp",
            alt: "Illustrated Privexa dashboard showing today's requests, the private details kept in, and items waiting for approval",
          }}
        >
          <Link href="/privexa" className={buttonStyles({ variant: "text" })}>
            Look inside Privexa
          </Link>
        </ProductFeature>

        <ProductFeature
          flip
          id="cervigrade"
          name="CerviGrade"
          summary="Helps screening teams reach a clear recommendation, with a clinician making the decision."
          points={[
            { lead: "Checks the facts first", rest: "and says when something is missing." },
            { lead: "Shows its reasoning,", rest: "step by step, against published guidance." },
            { lead: "Under clinical validation.", rest: "The demo uses synthetic data." },
          ]}
          image={{
            src: "/images/previews/cervigrade-review.webp",
            alt: "Illustrated CerviGrade review screen showing a provisional recommendation, the steps behind it, and the clinician's decision buttons",
          }}
        >
          <Link href="/cervigrade" className={buttonStyles({ variant: "text" })}>
            How CerviGrade works
          </Link>
          <a href={cervigradeDemoUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: "text" })}>
            Open the demo<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </ProductFeature>
      </div>

      <div className="pt-16 lg:pt-24">
        <Section id="sectors" tone="soft" title="Made for work where privacy is not optional">
          <IconGrid
            columns={5}
            items={[
              { icon: "hospital", title: "Healthcare", body: "Notes, reports, images and slides.", href: "/solutions#healthcare" },
              { icon: "bank", title: "Finance", body: "Customer files and transactions.", href: "/solutions#financial-services" },
              { icon: "lock", title: "Government", body: "Controlled access to AI for staff.", href: "/solutions#government" },
              { icon: "flask", title: "Research", body: "Studies, datasets and sharing.", href: "/solutions#research" },
              { icon: "people", title: "Any workplace", body: "One controlled way for everyone to use AI.", href: "/solutions#enterprise" },
            ]}
          />
        </Section>
      </div>

      <section aria-labelledby="partners" className={cn(container, "pt-20 lg:pt-28")}>
        <h2 id="partners" className="max-w-[18em] text-balance text-title font-semibold">
          Pathology technology we bring to New Zealand
        </h2>
        <div className="mt-9"><PartnerCards /></div>
      </section>

      <section aria-labelledby="status" className={cn(container, "grid gap-x-16 gap-y-9 py-20 lg:grid-cols-12 lg:pb-16 lg:pt-28")}>
        <div className="lg:col-span-4">
          <h2 id="status" className="text-title font-semibold">
            Where each product stands today
          </h2>
          <p className="mt-5 text-ink-body">
            We publish this openly, so you know what is ready and what is still being tested. See{" "}
            <Link href="/trust" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              every Privexa feature
            </Link>
            .
          </p>
        </div>
        <div className="lg:col-span-8">
          <table className="w-full text-left text-[1.0625rem] leading-snug">
            <thead>
              <tr className="border-b-2 border-ink text-base text-ink-muted">
                <th scope="col" className="w-[42%] pb-3.5 pr-4 font-medium">Product</th>
                <th scope="col" className="w-[20%] pb-3.5 pr-4 font-medium">Made by</th>
                <th scope="col" className="pb-3.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((p) => (
                <tr key={p.name} className="border-b border-brand-line last:border-0">
                  <th scope="row" className="pr-4 font-semibold">
                    <Link href={p.href} className="block py-[18px] hover:text-brand hover:underline">
                      {p.name}
                    </Link>
                  </th>
                  <td className="py-[18px] pr-4">{p.maker}</td>
                  <td className="py-[18px]">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ClosingCta title="Bring one real task. We’ll show you what the AI would see." />
    </div>
  );
}
