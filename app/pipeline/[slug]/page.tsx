import { notFound } from "next/navigation";

import { CheckList, ClosingCta, IconGrid, PageHero, RuleList, Section } from "@/components/site/blocks";
import { LiveIcon } from "@/components/ui/LiveIcon";
import { pipelineCategories } from "@/config/pipeline";
import { pageMetadata } from "@/lib/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return pipelineCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const category = pipelineCategories.find((c) => c.slug === slug);
  if (!category) return {};
  return pageMetadata({ title: category.title, description: category.excerpt, path: `/pipeline/${slug}` });
}

export default async function PipelineCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = pipelineCategories.find((c) => c.slug === slug);
  if (!category) notFound();
  const others = pipelineCategories.filter((c) => c.slug !== slug);

  return (
    <>
      <PageHero
        title={category.headline}
        lead={<p>{category.excerpt}</p>}
        primary={{ label: "Discuss this area", href: "/contact?topic=pipeline" }}
        secondary={{ label: "All six areas", href: "/pipeline" }}
      />

      <section aria-labelledby="why-h" className="bg-brand text-white">
        <div className="mx-auto grid max-w-site items-center gap-x-16 gap-y-8 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-4" data-live-group>
            <span className="inline-flex rounded-[14px] bg-white p-7">
              <LiveIcon name={category.icon} className="h-32 w-32 lg:h-40 lg:w-40" />
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 id="why-h" className="text-[1.125rem] font-semibold tracking-normal text-brand-tint">{category.title}: why it matters</h2>
            <p className="mt-4 max-w-[44ch] text-[1.5rem] leading-snug tracking-[-0.015em] lg:text-[1.75rem]">{category.why}</p>
          </div>
        </div>
      </section>

      <Section id="helps" layout="split" title="What better testing could help with">
        <RuleList items={category.helps} />
      </Section>

      <Section id="settings" tone="soft" layout="split" title="Where it would be used" lead={<p>We are still working to bring this technology to New Zealand. It is not available from us yet.</p>}>
        <CheckList items={category.settings} />
      </Section>

      <Section id="others" title="Other areas we are working on">
        <IconGrid columns={5} items={others.map((c) => ({ icon: c.icon, title: c.title, href: `/pipeline/${c.slug}` }))} />
      </Section>

      <ClosingCta title="Tell us what your service needs." primary={{ label: "Contact us", href: "/contact?topic=pipeline" }} />
    </>
  );
}
