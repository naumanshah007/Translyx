"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { demoInterests } from "@/config/privexa";
import { siteConfig } from "@/config/site";
import { LiveIcon } from "@/components/ui/LiveIcon";
import { countEnquiry } from "@/lib/visits";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { choice, choiceOff, choiceOn, field, fieldLabel as label } from "@/components/ui/fieldStyles";
import { cn } from "@/lib/utils";

const interestFromParam: Record<string, string> = {
  enterprise: "Enterprise AI Privacy",
  healthcare: "Healthcare / Clinical Data",
  wsi: "Digital Pathology / WSI",
  documents: "Documents / Knowledge",
  platform: "Platform/API Integration",
  microsoft: "Microsoft 365 / Copilot",
  cloud: "Cloud Data",
  trial: "Enterprise AI Privacy",
};

function InterestPrefill({ onInterest, onTrial }: { onInterest: (v: string) => void; onTrial: () => void }) {
  const params = useSearchParams();
  const interest = params.get("interest");
  useEffect(() => {
    if (interest && interestFromParam[interest]) onInterest(interestFromParam[interest]);
    if (interest === "trial") onTrial();
  }, [interest, onInterest, onTrial]);
  return null;
}


export function DemoForm() {
  const [data, setData] = useState({
    name: "",
    organization: "",
    email: "",
    role: "",
    country: "",
    interest: "",
    message: "",
    company_website: "",
  });
  const [trial, setTrial] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = (k: keyof typeof data) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          source: "privexa-demo",
          inquiryType: `Privexa ${trial ? "trial access" : "demo"}: ${data.interest || "Unspecified"}`,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      countEnquiry("demo");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="py-10" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <LiveIcon name="approve" className="h-20 w-20" />
        <h2 className="mt-6 text-title font-semibold">We have your request</h2>
        <p className="mt-4 max-w-[46ch] text-[1.125rem] text-ink-body">
          Someone from Translyx will email you, usually within two business days, to arrange a session around your task.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6" noValidate={false}>
      <Suspense fallback={null}>
        <InterestPrefill
          onInterest={(v) => setData((d) => (d.interest ? d : { ...d, interest: v }))}
          onTrial={() => setTrial(true)}
        />
      </Suspense>

      <fieldset>
        <legend className={label}>What would you like to see?</legend>
        <div className="flex flex-wrap gap-2">
          {demoInterests.map((i) => (
            <label
              key={i}
              className={cn(choice, data.interest === i ? choiceOn : choiceOff)}
            >
              <input
                type="radio"
                name="interest"
                value={i}
                checked={data.interest === i}
                onChange={set("interest")}
                className="sr-only"
              />
              {i}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="d-name" className={label}>Name</label>
          <input id="d-name" required autoComplete="name" className={field} value={data.name} onChange={set("name")} />
        </div>
        <div>
          <label htmlFor="d-org" className={label}>Organisation</label>
          <input id="d-org" required autoComplete="organization" className={field} value={data.organization} onChange={set("organization")} />
        </div>
        <div>
          <label htmlFor="d-email" className={label}>Business email</label>
          <input id="d-email" type="email" required autoComplete="email" className={field} value={data.email} onChange={set("email")} />
        </div>
        <div>
          <label htmlFor="d-role" className={label}>Role</label>
          <input id="d-role" autoComplete="organization-title" className={field} value={data.role} onChange={set("role")} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="d-country" className={label}>Country / region</label>
          <input id="d-country" autoComplete="country-name" className={field} value={data.country} onChange={set("country")} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="d-msg" className={label}>
            Message <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <textarea id="d-msg" rows={4} className={cn(field, "resize-y")} value={data.message} onChange={set("message")} />
        </div>
      </div>

      <label className="flex min-h-[44px] items-center gap-3 text-ink">
        <input
          type="checkbox"
          checked={trial}
          onChange={(e) => setTrial(e.target.checked)}
          className="h-6 w-6 shrink-0 rounded border-black/30 bg-transparent accent-brand"
        />
        I’m also interested in a trial.
      </label>

      {/* Honeypot */}
      <div className="hidden" aria-hidden>
        <label htmlFor="d-website">Website</label>
        <input id="d-website" tabIndex={-1} autoComplete="off" value={data.company_website} onChange={set("company_website")} />
      </div>

      {status === "error" && (
        <p className="rounded-lg bg-[#FDECEA] p-4 font-medium text-[#7A1710]" role="alert">
          Your request was not sent. Please try again, or email {siteConfig.company.email}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className={buttonStyles({ size: "lg", className: "w-full disabled:opacity-60 sm:w-auto" })}
      >
        {status === "sending" ? "Sending…" : "Request a demo"}
      </button>
      <p className="text-[0.9375rem] text-ink-muted">We only use these details to reply to you. See our <a href="/privacy" className="underline hover:text-ink">privacy policy</a>.</p>
    </form>
  );
}
