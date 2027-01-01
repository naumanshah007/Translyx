import { ActionLink, CheckList, ClosingCta, PageHero, container, type Action } from "@/components/site/blocks";
import { LiveIcon, type LiveIconName } from "@/components/ui/LiveIcon";
import { industries } from "@/config/privexa";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Solutions by Industry — Privexa & Translyx",
  description:
    "Governed, privacy-preserving AI for healthcare and pathology, financial services, government, research and life sciences, and organisation-wide enterprise AI.",
  path: "/solutions",
  keywords: ["healthcare AI privacy", "financial services AI governance", "public sector AI", "enterprise AI control"],
});

const detail: Record<string, { icon: LiveIconName; headline: string; fit: string; points: string[]; cta: Action }> = {
  healthcare: {
    icon: "hospital",
    headline: "Use AI on clinical work, with patient details protected.",
    fit: "Privexa protects text, documents and images. Protection for pathology slides is under validation.",
    points: ["Summarise notes and reports", "Share slides and images for research", "Work with recorded consultations"],
    cta: { label: "Discuss a healthcare use", href: "/privexa/demo?interest=healthcare" },
  },
  "financial-services": {
    icon: "bank",
    headline: "Get useful answers, with account details protected.",
    fit: "Names and numbers become stand-ins, so analysts still get clear answers about who did what.",
    points: ["Review applications and case files", "Work with transaction data", "Show what each AI request contained"],
    cta: { label: "Request a demo", href: "/privexa/demo?interest=enterprise" },
  },
  government: {
    icon: "lock",
    headline: "Give staff AI, and keep control of public information.",
    fit: "You set the rules and approve the models. Private deployment can help meet data residency requirements.",
    points: ["Handle sensitive information", "Control which staff can use which models", "Keep data where it has to stay"],
    cta: { label: "Request a demo", href: "/privexa/demo?interest=enterprise" },
  },
  research: {
    icon: "flask",
    headline: "Share data with colleagues, not identities.",
    fit: "Protected copies let teams use AI and work with others, with a clear record of what was shared.",
    points: ["Analyse research documents", "Support clinical studies", "Prepare data for collaborators"],
    cta: { label: "Request a demo", href: "/privexa/demo?interest=documents" },
  },
  enterprise: {
    icon: "people",
    headline: "One controlled way for everyone to use AI.",
    fit: "Chat, documents and your own software all go through the same rules, whichever AI model you choose.",
    points: ["Bring hidden AI use into the open", "Apply one policy to every provider", "Keep a record of what was shared"],
    cta: { label: "Ask about a trial", href: "/privexa/demo?interest=trial" },
  },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        title="For work where privacy is not optional."
        lead={<p>Find the sector closest to yours. These are the fields we build for, not a list of customers.</p>}
        primary={{ label: "Request a demo", href: "/privexa/demo" }}
      />
      {industries.map((ind, i) => {
        const s = detail[ind.id];
        return (
          <section key={ind.id} id={ind.id} aria-labelledby={`${ind.id}-h`} className={cn("scroll-mt-20", i % 2 === 0 ? "bg-brand-soft" : "bg-white")}>
            <div className={cn(container, "grid items-start gap-x-16 gap-y-8 py-14 lg:grid-cols-12 lg:py-20")}>
              <div className="lg:col-span-7" data-live-group>
                <LiveIcon name={s.icon} className="h-20 w-20" />
                <p className="mt-6 text-[1.125rem] font-semibold text-brand">{ind.title}</p>
                <h2 id={`${ind.id}-h`} className="mt-1 text-balance text-title font-semibold">{s.headline}</h2>
              </div>
              <div className="lg:col-span-5 lg:pt-4">
                <p className="text-[1.125rem] leading-relaxed text-ink-body">{s.fit}</p>
                <div className="my-7"><CheckList items={s.points} /></div>
                <ActionLink action={s.cta} variant="text" />
              </div>
            </div>
          </section>
        );
      })}
      <ClosingCta title="Don’t see your sector? Ask us." primary={{ label: "Contact us", href: "/contact" }} />
    </>
  );
}
