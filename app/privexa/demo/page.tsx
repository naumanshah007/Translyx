import { PrivexaSubnav } from "@/components/privexa/Chrome";
import { DemoForm } from "@/components/privexa/DemoForm";
import { CheckList, container } from "@/components/site/blocks";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Request a Privexa Demo",
  description:
    "See what your AI sees after Privexa. Request a demo for enterprise AI privacy, clinical data, digital pathology / WSI, documents and knowledge, or platform integration.",
  path: "/privexa/demo",
});

export default function DemoPage() {
  return (
    <>
      <PrivexaSubnav />
      <section className={cn(container, "grid gap-x-20 gap-y-12 py-12 sm:py-16 lg:grid-cols-[5fr_7fr] lg:py-[72px]")}>
        <div>
          <h1 className="text-balance text-title font-semibold">See what the AI would see.</h1>
          <p className="mt-5 text-[1.1875rem] leading-normal text-ink-body">
            Tell us about one real task. We’ll plan the session around it, not around a standard tour.
          </p>
          <h2 className="mb-4 mt-10 text-[1.25rem] font-semibold tracking-[-0.02em]">What we’ll cover</h2>
          <CheckList
            items={[
              "Your task, and which details in it are private",
              "The original, the protected version and the restored answer, live",
              "Where Privexa would run and which AI models you would approve",
              "Trial access or a slide evaluation, if that fits",
            ]}
          />
        </div>
        <div className="rounded-[14px] bg-brand-soft p-5 sm:p-9">
          <DemoForm />
        </div>
      </section>
    </>
  );
}
