import { PrivexaSubnav } from "@/components/privexa/Chrome";
import { CheckList, ClosingCta, FlowStrip, PageHero, RuleList, Section, Steps } from "@/components/site/blocks";
import { pageMetadata } from "@/lib/metadata";

/**
 * Privexa Shield, from privexa-chat/integrations/microsoft365. Its own guide
 * calls it a technical pilot for synthetic data only, and says ordinary Copilot
 * chats are outside its coverage. Keep both facts next to every claim here.
 */
export const metadata = pageMetadata({
  title: "Privexa for Microsoft 365 — A Private Check Before Copilot or Teams",
  description:
    "Privexa Shield checks a draft in your own workspace, then lets you use the masked version through an agent in Microsoft 365 Copilot or Teams. A technical pilot, tested with made-up data only.",
  path: "/privexa/microsoft-365",
  keywords: ["Microsoft 365 Copilot privacy", "Copilot data protection", "Teams AI agent privacy", "Azure OpenAI privacy", "Privexa Shield"],
});

const kept = "rounded-md px-[0.3em] py-[0.08em] font-semibold [box-decoration-break:clone] [-webkit-box-decoration-break:clone]";
const sample = "max-w-[30ch] border-t pt-5 text-[1.1875rem] leading-[1.75]";

function Masked() {
  const token = `${kept} bg-white text-brand`;
  return (
    <>
      Draft an update for <span className={token}>Person 1</span> about the <span className={token}>Amount 1</span> invoice.
    </>
  );
}

export default function Microsoft365Page() {
  return (
    <>
      <PrivexaSubnav />
      <PageHero
        title="Check it privately. Then use it in Microsoft 365."
        lead={<p>Privexa Shield hides private details in your own workspace first. Only the masked version goes to its agent in Copilot or Teams.</p>}
        primary={{ label: "Discuss a pilot", href: "/privexa/demo?interest=microsoft" }}
        note={
          <p>
            <strong className="font-semibold text-ink">Technical pilot.</strong> Built and tested with made-up data only. It is not ready for real
            customer information, and we prove it in your own Microsoft test environment first.
          </p>
        }
      >
        <FlowStrip
          label="What each place sees"
          items={[
            {
              title: "Your workspace",
              body: "Sees the real draft. It runs on a system your organisation controls.",
              detail: (
                <p className={`${sample} border-brand-tint`}>
                  Draft an update for <span className={`${kept} bg-brand-tint`}>Aria Li</span> about the{" "}
                  <span className={`${kept} bg-brand-tint`}>$12,345</span> invoice.
                </p>
              ),
            },
            {
              title: "Copilot or Teams",
              body: "Sees a short code and the masked draft.",
              detail: <p className={`${sample} border-white/40`}><Masked /></p>,
            },
            {
              title: "Your Azure OpenAI",
              body: "Gets the same masked draft, and only after you approve it.",
              detail: <p className={`${sample} border-white/40`}><Masked /></p>,
            },
          ]}
        />
      </PageHero>

      <Section id="how" title="Four steps, with you in control">
        <Steps
          items={[
            { icon: "chat", title: "Write it privately", body: "Start in the Privexa workspace, not in a Microsoft app." },
            { icon: "find", title: "Check what is hidden", body: "Privexa masks names, amounts and emails. Add anything it missed." },
            { icon: "key", title: "Share a code", body: "Give the Privexa Shield agent a code that lasts five minutes. Never paste the original." },
            { icon: "approve", title: "Approve or cancel", body: "See the masked draft once more, then send it or discard it." },
          ]}
        />
      </Section>

      <Section
        id="coverage"
        tone="soft"
        title="What it protects, and what it does not"
        lead={<p>Shield protects only what goes through it. Everyone who uses it needs to know where that line is.</p>}
      >
        <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
          <div>
            <h3 className="mb-5 text-[1.375rem] font-semibold tracking-[-0.02em]">It covers</h3>
            <CheckList
              items={[
                "Drafts you prepare in the Privexa workspace first",
                "Requests sent to the Privexa Shield agent",
                "Your own business apps, when they call Shield directly",
                "Replies, which are checked and stay masked",
              ]}
            />
          </div>
          <div>
            <h3 className="mb-5 text-[1.375rem] font-semibold tracking-[-0.02em]">It does not cover</h3>
            <CheckList
              no
              items={[
                "Ordinary Copilot chats",
                "Email, documents, attachments or meetings in Microsoft 365",
                "Other agents and add-ins",
                "Anything typed straight into a Microsoft app, which Microsoft receives",
              ]}
            />
          </div>
        </div>
      </Section>

      <Section
        id="needs"
        layout="split"
        title="What a pilot needs"
        lead={<p>We set it up with your IT team, for a small test group, using made-up data.</p>}
      >
        <RuleList
          items={[
            { title: "A Microsoft 365 test group", body: "With Copilot or Teams, and permission to install a custom agent." },
            { title: "Your own Azure OpenAI", body: "So requests go to a service your organisation has approved." },
            { title: "A private server", body: "Runs the workspace and the check, on a system you control." },
            { title: "An agreed test", body: "Before any real data, we test access, cancelling, expiry and missed details with your team." },
          ]}
        />
        <p className="mt-6 text-[0.9375rem] text-ink-muted">
          Privexa Shield is made by Translyx. It is not made or endorsed by Microsoft. Microsoft 365, Copilot, Teams and Azure are
          trademarks of Microsoft.
        </p>
      </Section>

      <ClosingCta
        title="Want to test it with your Microsoft team?"
        primary={{ label: "Discuss a pilot", href: "/privexa/demo?interest=microsoft" }}
        secondary={{ label: "All of Privexa", href: "/privexa" }}
      />
    </>
  );
}
