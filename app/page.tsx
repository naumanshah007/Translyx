import Link from "next/link";

import { BoundaryDemo } from "@/components/home/BoundaryDemo";
import { FourFields } from "@/components/home/FourFields";
import { ClosingCta, IconGrid, RuleList, Section, container } from "@/components/site/blocks";
import { FounderPhoto } from "@/components/site/FounderPhoto";
import { PartnerCards } from "@/components/site/PartnerCards";
import { ProductPicture } from "@/components/site/ProductPicture";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { LiveIcon } from "@/components/ui/LiveIcon";
import { cervigradeDemoUrl } from "@/config/cervigrade";
import { pipelineCategories } from "@/config/pipeline";
import { portfolio } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Translyx — Technology for Trusted AI, Diagnostics and Clinical Transformation",
  description:
    "Based in New Zealand, Translyx brings proven pathology technology from overseas to local hospitals and laboratories. We also build Privexa for private AI and CerviGrade for cervical screening.",
  path: "/",
});

/**
 * The page introduces the company first, then follows the three ways it works:
 * technology we bring, software we build, tests we are working towards.
 */
function ProductPoints({ items }: { items: { lead: string; rest: string }[] }) {
  return (
    <ul className="space-y-3">
      {items.map((p) => (
        <li key={p.lead} className="border-t border-brand-line pt-3">
          <strong className="font-semibold">{p.lead}</strong> {p.rest}
        </li>
      ))}
    </ul>
  );
}

const productName = "text-[2.25rem] font-semibold leading-none tracking-[-0.03em] sm:text-[2.75rem]";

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

      <section className={cn(container, "grid items-end gap-x-16 gap-y-7 pb-10 pt-9 sm:pt-12 lg:grid-cols-12 lg:pb-12 lg:pt-14")}>
        <h1 className="text-balance text-hero font-semibold lg:col-span-8">
          Technology for trusted AI, diagnostics and clinical transformation.
        </h1>
        <div className="lg:col-span-4">
          <p className="text-[1.1875rem] leading-normal text-ink-body">
            Based in New Zealand, Translyx brings proven technology from overseas to hospitals and laboratories here. We also
            build our own software for sensitive work, and support you from the first trial to everyday use.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/contact" className={buttonStyles({ size: "lg", className: "max-sm:grow" })}>
              Talk to us
            </Link>
            <Link href="/company" className={buttonStyles({ variant: "text" })}>
              About Translyx
            </Link>
          </div>
        </div>
      </section>

      <FourFields />

      {/* Who we are */}
      <section aria-labelledby="company" className={cn(container, "grid items-center gap-x-16 gap-y-10 py-14 sm:py-20 lg:grid-cols-12 lg:py-28")}>
        <figure className="lg:col-span-5">
          <FounderPhoto
            alt="Dr Ehsan Ullah speaking at a pathology conference"
            sizes="(min-width: 1024px) 520px, 100vw"
            className="h-[340px] w-full rounded-[14px] object-cover object-[50%_26%] sm:h-[460px] lg:h-[600px]"
          />
          <figcaption className="mt-3 text-[0.9375rem] text-ink-muted">Dr Ehsan Ullah, Founding Director</figcaption>
        </figure>
        <div className="lg:col-span-7">
          <h2 id="company" className="text-balance text-product font-semibold">
            Founded in Auckland by a physician scientist.
          </h2>
          <p className="mt-6 max-w-[58ch] text-[1.1875rem] leading-relaxed text-ink-body">
            Dr Ehsan Ullah started Translyx to turn good ideas from around the world into tools that work in local clinics
            and laboratories. We do that in three ways.
          </p>
          <div className="mt-8">
            <RuleList
              items={[
                { title: "We bring", body: "Proven technology made by partners, with local advice, setup and training." },
                { title: "We build", body: "Our own software, for work where privacy and clinical judgement matter most." },
                { title: "We work towards", body: "New diagnostic tests that New Zealand clinics and laboratories need." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* We bring */}
      <section id="bring" aria-labelledby="bring-h" className={cn(container, "scroll-mt-20 pb-20 lg:pb-28")}>
        <div className="grid gap-x-16 gap-y-4 border-t-2 border-ink pt-8 lg:grid-cols-12">
          <h2 id="bring-h" className="text-balance text-title font-semibold lg:col-span-7">
            The technology we bring to New Zealand
          </h2>
          <p className="text-[1.125rem] leading-relaxed text-ink-body lg:col-span-5 lg:pt-2">
            Pathology tools made by our partners. We help laboratories choose them, test them, set them up and learn to use
            them.{" "}
            <Link href="/digital-pathology#journey" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              Follow one sample through the lab
            </Link>
          </p>
        </div>
        <div className="mt-10">
          <PartnerCards />
        </div>
      </section>

      {/* We build */}
      <section id="build" aria-labelledby="build-h" className="scroll-mt-20">
        <div className={container}>
          <h2 id="build-h" className="border-t-2 border-ink pt-8 text-title font-semibold">
            The software we build
          </h2>
          <div className="grid gap-x-16 gap-y-7 pb-12 pt-10 lg:grid-cols-12 lg:pb-14 lg:pt-14">
            <div className="lg:col-span-5">
              <h3 className={productName}>Privexa</h3>
              <p className="mt-4 max-w-[30ch] text-[1.25rem] leading-snug text-ink-body">
                Lets your people use AI without giving away more than the task needs.
              </p>
              <Link href="/privexa" className={buttonStyles({ variant: "text", className: "mt-3" })}>
                Look inside Privexa
              </Link>
            </div>
            <div className="lg:col-span-7">
              <ProductPoints
                items={[
                  { lead: "Works across", rest: "text, documents, images and audio." },
                  { lead: "You choose", rest: "which AI models are approved." },
                  { lead: "Every request is recorded,", rest: "so you can show exactly what left." },
                  { lead: "Use all of it, or one part:", rest: "chat, images, cloud data or notes." },
                ]}
              />
            </div>
          </div>
        </div>

        <BoundaryDemo />

        <div className={cn(container, "grid items-center gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-28")}>
          <div className="lg:order-2 lg:col-span-4">
            <h3 className={productName}>CerviGrade</h3>
            <p className="mb-7 mt-4 text-[1.25rem] leading-snug text-ink-body">
              Helps screening teams reach a clear recommendation, with a clinician making the decision.
            </p>
            <ProductPoints
              items={[
                { lead: "Checks the facts first", rest: "and says when something is missing." },
                { lead: "Shows its reasoning,", rest: "step by step, against published guidance." },
                { lead: "Under clinical validation.", rest: "The demo uses synthetic data." },
              ]}
            />
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1">
              <Link href="/cervigrade" className={buttonStyles({ variant: "text" })}>
                How CerviGrade works
              </Link>
              <a href={cervigradeDemoUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: "text" })}>
                Open the demo<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <figure className="min-w-0 lg:order-1 lg:col-span-8">
            <div className="overflow-hidden rounded-[14px] border border-brand-tint">
              <ProductPicture
                src="/images/previews/cervigrade-review.webp"
                alt="Illustrated CerviGrade review screen showing a provisional recommendation, the steps behind it, and the clinician's decision buttons"
                sizes="(min-width: 1024px) 840px, 100vw"
              />
            </div>
            <figcaption className="mt-3 text-[0.9375rem] text-ink-muted">Illustration with made-up data.</figcaption>
          </figure>
        </div>
      </section>

      {/* We work towards */}
      <section id="next" aria-labelledby="next-h" className="scroll-mt-20 bg-leaf-soft py-16 lg:py-24">
        <div className={container}>
          <div className="grid gap-x-16 gap-y-4 lg:grid-cols-12">
            <h2 id="next-h" className="text-balance text-title font-semibold lg:col-span-7">
              The tests we are working towards
            </h2>
            <p className="text-[1.125rem] leading-relaxed text-ink-body lg:col-span-5 lg:pt-2">
              Six areas where better testing could help patients here. These are not products you can buy from us yet.{" "}
              <Link href="/pipeline" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
                See all our research
              </Link>
            </p>
          </div>
          <ul className="mt-11 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:mt-14 xl:grid-cols-6">
            {pipelineCategories.map((c) => (
              <li key={c.slug} data-live-group>
                <Link href={`/pipeline/${c.slug}`} className="group block rounded-lg">
                  <LiveIcon name={c.icon} className="h-16 w-16 lg:h-20 lg:w-20" />
                  <h3 className="mt-5 max-w-[10em] text-[1.25rem] font-semibold leading-tight tracking-[-0.02em] group-hover:text-brand group-hover:underline">
                    {c.title}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="status" className={cn(container, "grid gap-x-16 gap-y-9 py-20 lg:grid-cols-12 lg:py-28")}>
        <div className="lg:col-span-4">
          <h2 id="status" className="text-title font-semibold">
            Where each product stands today
          </h2>
          <p className="mt-5 text-ink-body">
            We publish this openly, so you know what is ready and what is still being tested.{" "}
            <Link href="/trust" className="font-semibold text-brand underline underline-offset-4 hover:text-ink">
              See every Privexa feature
            </Link>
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

      <Section id="sectors" tone="soft" title="Who it is for">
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

      <ClosingCta
        title="Tell us what you are working on."
        primary={{ label: "Talk to us", href: "/contact" }}
        secondary={{ label: "Request a Privexa demo", href: "/privexa/demo" }}
      />
    </div>
  );
}
