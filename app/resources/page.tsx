import { VideoGallery } from "@/components/privexa/VideoGallery";
import { ClosingCta, Faq, IconGrid, JsonLd, PageHero, Section } from "@/components/site/blocks";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Resources — Privexa, Digital Pathology & Translyx",
  description: "Videos, Privexa overview, architecture, whole-slide privacy, deployment, product status, FAQs and news from Translyx.",
  path: "/resources",
});

const faqs = [
  { q: "Is Privexa a separate company?", a: "No. Translyx Limited, a New Zealand technology company, builds and offers Privexa." },
  { q: "Does Privexa replace our AI provider?", a: "No. Privexa sits between your organisation and the AI models you approve. You keep your choice of model, and your privacy rules stay the same when you change it." },
  { q: "Can we use just one part of Privexa?", a: "Yes. Chat, Images, Cloud Shield and Scribe are also built as separate products, each with its own sign-in. Each part is at a different stage, so check its status first." },
  { q: "Does Privexa work with Microsoft Copilot?", a: "We have a technical pilot called Privexa Shield. You check a draft in a private workspace, then use its masked version through a Privexa agent in Copilot or Teams. It has only used made-up data so far, and it does not protect ordinary Copilot chats." },
  { q: "Can you guarantee nothing will leak?", a: "No system can honestly promise that. Privexa is designed to share as little as possible, to stop when it cannot confirm protection, and to record what was cleared to leave." },
  { q: "Is pathology slide protection ready to use?", a: "It is built and in extended validation. We run evaluations on your own slides to confirm that it fits." },
  { q: "Can we run Privexa ourselves?", a: "Private cloud, on-premises and restricted setups are part of our direction. We scope each one with the customer." },
  { q: "Is there a free trial?", a: "Organisations can ask for trial access through the demo form, and we will set it up with you." },
];

export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <PageHero title="Videos, guides and straight answers." lead={<p>Start with a short video, or go straight to the topic you need.</p>} primary={{ label: "Request a demo", href: "/privexa/demo" }} />
      <section id="videos" aria-label="Videos" className="mx-auto max-w-site scroll-mt-20 px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <VideoGallery />
      </section>
      <Section id="guides" title="Guides" tone="soft">
        <IconGrid
          columns={4}
          items={[
            { icon: "protect", title: "What Privexa does", body: "The overview, with a live example.", href: "/privexa" },
            { icon: "record", title: "Trust and status", body: "How it works and what is ready.", href: "/trust" },
            { icon: "slide", title: "Slide privacy", body: "Protecting pathology slides.", href: "/privexa/wsi" },
            { icon: "api", title: "Platform and API", body: "Adding Privexa to your product.", href: "/privexa/platform" },
            { icon: "server", title: "Deployment", body: "Where it can run.", href: "/privexa/deployment" },
            { icon: "bank", title: "By sector", body: "Health, finance, government, research.", href: "/solutions" },
            { icon: "pathway", title: "CerviGrade", body: "Cervical screening support.", href: "/cervigrade" },
            { icon: "globe", title: "News", body: "Diagnostics and pathology updates.", href: "/news" },
          ]}
        />
      </Section>
      <Section id="faq" layout="split" title="Common questions" lead={<p>Can’t find yours? Email us and we’ll answer it.</p>}>
        <Faq items={faqs} />
      </Section>
      <ClosingCta title="Bring one real task. We’ll show you what the AI would see." />
    </>
  );
}
