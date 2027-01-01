"use client";

import { useMemo, useState } from "react";
import { SwitchChip } from "@/components/ui/SwitchChip";
import { cn } from "@/lib/utils";

/**
 * Deterministic, local-only illustration of Privexa's protect → AI → reconstruct
 * loop. No model is called; values are fictional.
 */

type EntityType = "person" | "account" | "email" | "phone" | "address" | "date" | "amount" | "custom";

const entityLabels: Record<EntityType, string> = {
  person: "Names",
  account: "Accounts",
  email: "Emails",
  phone: "Phone numbers",
  address: "Addresses",
  date: "Dates",
  amount: "Amounts",
  custom: "Project names",
};

const placeholderPrefix: Record<EntityType, string> = {
  person: "Person",
  account: "Account",
  email: "Email",
  phone: "Phone",
  address: "Address",
  date: "Date",
  amount: "Amount",
  custom: "Project",
};

type Segment = string | { text: string; type: EntityType };

const source: Segment[] = [
  "Please review ",
  { text: "Sarah Patel", type: "person" },
  "'s loan application, received ",
  { text: "14 March 2026", type: "date" },
  ". Account ",
  { text: "12-8839-2219234-00", type: "account" },
  " has a balance of ",
  { text: "$86,420", type: "amount" },
  ". She lives at ",
  { text: "42 Kauri Street, Ponsonby", type: "address" },
  " and can be reached on ",
  { text: "021 555 0148", type: "phone" },
  " or ",
  { text: "sarah@example.com", type: "email" },
  ". Reference: ",
  { text: "Project Harbour", type: "custom" },
  ".",
];

/** The fictional AI reply — written against placeholders only. */
const reply: Segment[] = [
  "Summary for ",
  { text: "Sarah Patel", type: "person" },
  ": the application dated ",
  { text: "14 March 2026", type: "date" },
  " references account ",
  { text: "12-8839-2219234-00", type: "account" },
  " with a balance of ",
  { text: "$86,420", type: "amount" },
  ". Recommend verifying contact details before proceeding under ",
  { text: "Project Harbour", type: "custom" },
  ".",
];

const allTypes = Object.keys(entityLabels) as EntityType[];

function buildPlaceholders() {
  const counters: Partial<Record<EntityType, number>> = {};
  const map = new Map<string, string>();
  for (const seg of source) {
    if (typeof seg === "string" || map.has(seg.text)) continue;
    const n = (counters[seg.type] ?? 0) + 1;
    counters[seg.type] = n;
    map.set(seg.text, `${placeholderPrefix[seg.type]} ${n}`);
  }
  return map;
}

const mark = "rounded-md px-[0.3em] py-[0.1em] font-semibold [box-decoration-break:clone] [-webkit-box-decoration-break:clone]";

function Pane({ label, caption, tone, children }: { label: string; caption: string; tone: "soft" | "brand" | "ink"; children: React.ReactNode }) {
  return (
    <div className={cn("p-6 sm:p-8 lg:p-9", tone === "soft" && "bg-brand-soft", tone === "brand" && "bg-brand text-white", tone === "ink" && "bg-ink text-white")}>
      <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em]">{label}</h3>
      <p className={cn("text-[0.9375rem]", tone === "soft" ? "text-ink-muted" : "text-brand-tint")}>{caption}</p>
      <div className="mt-5 text-[1.125rem] leading-[1.85]">{children}</div>
    </div>
  );
}

export function WhatAISees() {
  const [enabled, setEnabled] = useState<Set<EntityType>>(new Set(allTypes));
  const placeholders = useMemo(buildPlaceholders, []);

  const toggle = (t: EntityType) =>
    setEnabled((prev) => {
      const next = new Set(prev);
      if (!next.delete(t)) next.add(t);
      return next;
    });

  const render = (segments: Segment[], mode: "original" | "protected" | "restored") =>
    segments.map((seg, i) => {
      if (typeof seg === "string") return <span key={i}>{seg}</span>;
      if (mode === "protected") {
        return enabled.has(seg.type) ? (
          <span key={i} className={cn(mark, "whitespace-nowrap bg-white text-brand")}>{placeholders.get(seg.text)}</span>
        ) : (
          <span key={i} className={cn(mark, "bg-caution-soft text-caution-ink")}>{seg.text}</span>
        );
      }
      return (
        <span key={i} className={cn(mark, mode === "restored" ? "bg-leaf-bright text-ink" : "bg-brand-tint")}>{seg.text}</span>
      );
    });

  const shared = allTypes.filter((t) => !enabled.has(t));

  return (
    <div>
      <fieldset>
        <legend className="mb-4 font-semibold">Keep these private:</legend>
        <div className="flex flex-wrap gap-2.5">
          {allTypes.map((t) => (
            <SwitchChip key={t} label={entityLabels[t]} on={enabled.has(t)} onToggle={() => toggle(t)} />
          ))}
        </div>
      </fieldset>

      <div className="mt-8 grid overflow-hidden rounded-[14px] lg:grid-cols-3">
        <Pane label="Your team writes" caption="Inside your organisation" tone="soft">{render(source, "original")}</Pane>
        <Pane label="The AI receives" caption="The only version that leaves" tone="brand">
          <div aria-live="polite">{render(source, "protected")}</div>
        </Pane>
        <Pane label="Your team reads" caption="The answer, with real details restored" tone="ink">{render(reply, "restored")}</Pane>
      </div>

      <p className="mt-5 text-[0.9375rem] text-ink-muted" aria-live="polite">
        {shared.length === 0
          ? "Every type is protected."
          : `Your rules now share ${shared.map((t) => entityLabels[t].toLowerCase()).join(", ")}, shown in yellow.`}{" "}
        Made-up details. No AI model is called on this page.
      </p>
    </div>
  );
}
