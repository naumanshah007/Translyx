"use client";

import { useState } from "react";
import { SwitchChip } from "@/components/ui/SwitchChip";
import { cn } from "@/lib/utils";

/**
 * The home page's live example: the same message on both sides of the boundary.
 * Runs entirely in the browser with fictional details. No AI model is called.
 */

const KINDS = ["Names", "Dates", "Accounts", "Amounts", "Contacts"] as const;
type Kind = (typeof KINDS)[number];
type Segment = string | { text: string; kind: Kind; token: string };

const message: Segment[] = [
  "Please review ",
  { text: "Sarah Patel", kind: "Names", token: "Person 1" },
  "’s loan application from ",
  { text: "14 March 2026", kind: "Dates", token: "Date 1" },
  ". Account ",
  { text: "12-8839-2219234-00", kind: "Accounts", token: "Account 1" },
  " has a balance of ",
  { text: "$86,420", kind: "Amounts", token: "Amount 1" },
  ". She can be reached at ",
  { text: "sarah@example.com", kind: "Contacts", token: "Email 1" },
  ".",
];

const mark = "rounded-md px-[0.3em] py-[0.1em] font-semibold [box-decoration-break:clone] [-webkit-box-decoration-break:clone]";
const messageText = "mt-5 text-[1.25rem] leading-[1.8] tracking-[-0.01em] lg:text-[1.625rem] lg:leading-[1.75]";

export function BoundaryDemo() {
  // Dates start switched off, so the page shows both outcomes straight away.
  const [shared, setShared] = useState<ReadonlySet<Kind>>(new Set<Kind>(["Dates"]));
  const [view, setView] = useState<"team" | "ai">("ai");

  const toggle = (kind: Kind) =>
    setShared((prev) => {
      const next = new Set(prev);
      if (!next.delete(kind)) next.add(kind);
      return next;
    });

  const viewButton = (key: "team" | "ai", label: string) => (
    <button
      type="button"
      aria-pressed={view === key}
      onClick={() => setView(key)}
      className={cn(
        "min-h-[46px] rounded-md text-base font-semibold transition-colors",
        view === key ? "bg-ink text-white" : "text-ink"
      )}
    >
      {label}
    </button>
  );

  return (
    <section aria-labelledby="boundary-heading">
      <h2 id="boundary-heading" className="sr-only">
        See what an AI model receives
      </h2>

      {/* Phones show one side at a time */}
      <div
        role="group"
        aria-label="Choose a side"
        className="mx-4 mb-4 grid grid-cols-2 rounded-lg border border-brand-tint bg-white p-1 sm:mx-6 md:hidden"
      >
        {viewButton("team", "Your team writes")}
        {viewButton("ai", "AI receives")}
      </div>

      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "bg-brand-soft px-4 py-9 sm:px-6 md:block md:py-12 md:pl-[max(2rem,calc((100vw-1360px)/2+2rem))] md:pr-10 lg:pr-20",
            view !== "team" && "hidden"
          )}
        >
          <h3 className="text-[1.125rem] font-semibold tracking-normal">What your team writes</h3>
          <p className={messageText}>
            {message.map((s, i) =>
              typeof s === "string" ? (
                s
              ) : (
                <span key={i} className={cn(mark, "bg-brand-tint")}>
                  {s.text}
                </span>
              )
            )}
          </p>
        </div>

        <div
          className={cn(
            "bg-brand px-4 py-9 text-white sm:px-6 md:block md:py-12 md:pl-10 md:pr-[max(2rem,calc((100vw-1360px)/2+2rem))] lg:pl-20",
            view !== "ai" && "hidden"
          )}
        >
          <h3 className="text-[1.125rem] font-semibold tracking-normal">What the AI model receives</h3>
          <p className={messageText} aria-live="polite">
            {message.map((s, i) =>
              typeof s === "string" ? (
                s
              ) : shared.has(s.kind) ? (
                <span key={i} className={cn(mark, "bg-caution-soft text-caution-ink")}>
                  {s.text}
                </span>
              ) : (
                <span key={i} className={cn(mark, "whitespace-nowrap bg-white text-brand")}>
                  {s.token}
                </span>
              )
            )}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-site px-4 pt-7 sm:px-6 lg:px-8">
        <fieldset className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <legend className="float-left mr-7 font-semibold max-lg:mb-4 max-lg:w-full">
            Your policy decides what stays private. Try it:
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {KINDS.map((kind) => (
              <SwitchChip key={kind} label={kind} on={!shared.has(kind)} onToggle={() => toggle(kind)} />
            ))}
          </div>
        </fieldset>
        <p className="mt-4 text-[0.9375rem] text-ink-muted">
          Example with made-up details. No AI model is called on this page.
        </p>
      </div>
    </section>
  );
}
