import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/sections/ContactForm";

const contactDescription = `Contact ${siteConfig.companyName} about Aiforia digital pathology AI, Algoscope workflow automation, the Translyx pipeline, and clinical technology partnerships in New Zealand and Oceania.`;

export const metadata: Metadata = {
  title: "Contact Translyx",
  description: contactDescription,
  keywords: [
    "Translyx contact",
    "Translyx Limited contact",
    "request walkthrough",
    "Aiforia New Zealand contact",
    "clinical technology contact NZ",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Translyx",
    description: contactDescription,
    url: `${siteConfig.url}/contact`,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630, alt: "Contact Translyx" }],
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Translyx",
    url: `${siteConfig.url}/contact`,
    description: contactDescription,
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.companyName,
      email: siteConfig.company.email,
      url: siteConfig.url,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.company.email,
        areaServed: ["NZ", "AU", "Oceania"],
      },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />

      <section className="mx-auto grid max-w-site gap-x-20 gap-y-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[5fr_7fr] lg:px-8 lg:py-[72px]">
        <div>
          <h1 className="text-hero font-semibold">Talk to us.</h1>
          <p className="mt-5 max-w-[40ch] text-[1.1875rem] leading-normal text-ink-body">
            Tell us what you are working on. Someone from Translyx will reply, usually within two business days.
          </p>
          <dl className="mt-10 space-y-5 border-t border-brand-line pt-7">
            <div>
              <dt className="text-ink-muted">Email</dt>
              <dd className="font-semibold"><a href={`mailto:${siteConfig.company.email}`} className="text-brand underline underline-offset-4 hover:text-ink">{siteConfig.company.email}</a></dd>
            </div>
            <div>
              <dt className="text-ink-muted">Where we are</dt>
              <dd className="font-semibold">{siteConfig.company.location}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Want to see Privexa?</dt>
              <dd className="font-semibold"><Link href="/privexa/demo" className="text-brand underline underline-offset-4 hover:text-ink">Request a demo</Link></dd>
            </div>
          </dl>
        </div>
        <div className="rounded-[14px] bg-brand-soft p-5 sm:p-9">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
