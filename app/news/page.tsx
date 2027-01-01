import type { Metadata } from "next";
import { ClosingCta, PageHero, container } from "@/components/site/blocks";
import { NewsList } from "@/components/news/NewsList";
import { UpcomingEvents } from "@/components/news/UpcomingEvents";
import { getNewsItems } from "@/lib/news";
import { getUpcomingEvents } from "@/config/events";
import { siteConfig } from "@/config/site";

export const revalidate = 3600;

const pageDescription =
  "News intelligence for diagnostics, pathology, digital pathology AI, and governed clinical AI — curated for market awareness across New Zealand, Australia, and global healthcare.";

export const metadata: Metadata = {
  title: "News — Diagnostics, Pathology & Clinical AI Intelligence",
  description: pageDescription,
  keywords: [
    "diagnostics news New Zealand",
    "digital pathology news",
    "clinical AI news",
    "pathology news Australia",
    "AI governance healthcare",
    "diagnostics market intelligence",
  ],
  alternates: { canonical: "/news" },
  openGraph: {
    title: "News — Diagnostics, Pathology & Clinical AI Intelligence | Translyx",
    description: pageDescription,
    url: `${siteConfig.url}/news`,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630, alt: "Translyx News" }],
  },
};

export default async function NewsPage() {
  const items = await getNewsItems();
  const events = getUpcomingEvents();

  return (
    <>
      <PageHero
        title="What’s moving in diagnostics and clinical AI."
        lead={<p>Stories from New Zealand, Australia and beyond, chosen for people who work in pathology and healthcare.</p>}
      />

      <section aria-label="Stories" className={`${container} pb-20 lg:pb-28`}>
        <NewsList items={items} />
        <p className="mt-10 max-w-[75ch] text-[0.9375rem] text-ink-muted">
          Summaries are written with help from AI and link to the original source. They are for general awareness, and are not
          medical, regulatory or investment advice. Please check the original.
        </p>
      </section>

      <UpcomingEvents events={events} />

      <ClosingCta
        title="Bring your technology to New Zealand."
        primary={{ label: "Become a partner", href: "/contact?topic=partner" }}
        secondary={{ label: "How we work with partners", href: "/partners" }}
      />
    </>
  );
}
