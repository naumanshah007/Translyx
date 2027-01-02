"use client";

import Image from "next/image";
import Link from "next/link";

import { useLive } from "@/components/ui/LiveIcon";
import { cn } from "@/lib/utils";

/**
 * The company at a glance: the four fields Translyx works in, side by side.
 * Each panel says who makes the technology, so built, partner and future work
 * are never confused. The drawings move once, then again on hover.
 */

/** Private details on the left, what an AI model gets on the right. */
function PrivateAiArt() {
  const ref = useLive<HTMLDivElement>();
  const rows = [
    ["Sarah Patel", "Person 1"],
    ["$86,420", "Amount 1"],
    ["14 March", "Date 1"],
  ];
  return (
    <div ref={ref} className="live-icon grid h-full content-center gap-3 text-[1rem] sm:text-[1.1875rem] font-semibold leading-none">
      {rows.map(([from, to], i) => (
        <div key={to} className={cn("grid items-center gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-3", i > 0 && "max-sm:hidden")}>
          <span className="whitespace-nowrap text-brand-tint">{from}</span>
          <span
            className="li-pop w-full rounded-md bg-white px-3 py-2.5 sm:w-[6.6em] text-brand"
            style={{ ["--d" as string]: `${0.25 + i * 0.25}s` }}
          >
            {to}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Facts branch into possible pathways. One is followed, then a person confirms it. */
function DecisionArt() {
  const ref = useLive<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="24 0 242 190" preserveAspectRatio="xMinYMid meet" fill="none" strokeLinecap="round" strokeLinejoin="round" className="live-icon h-full w-full">
      <g stroke="#8FABF2" strokeWidth="3">
        <path d="M140 42v24M140 66C140 104 40 84 40 130M140 66c0 30 0 34 0 64" />
        <circle cx="40" cy="146" r="14" />
        <circle cx="140" cy="146" r="14" />
      </g>
      <path className="li-draw" pathLength={1} d="M140 42v24c0 38 96 18 96 58" stroke="#8BD34A" strokeWidth="5" />
      <circle cx="140" cy="24" r="17" fill="#fff" />
      <g className="li-pop" style={{ ["--d" as string]: "0.8s" }}>
        <circle cx="236" cy="148" r="27" fill="#8BD34A" />
        <path d="m224 149 8.5 8.5L249 140" stroke="#0F1F4D" strokeWidth="5" />
      </g>
    </svg>
  );
}

/** Sample tubes filling. */
function DiagnosticsArt() {
  const ref = useLive<SVGSVGElement>();
  const tubes = [
    { x: 30, y: 104, fill: "#2448B4" },
    { x: 92, y: 66, fill: "#489C00" },
    { x: 154, y: 122, fill: "#0F1F4D" },
    { x: 216, y: 84, fill: "#8FABF2" },
  ];
  return (
    <svg ref={ref} viewBox="21 0 242 190" preserveAspectRatio="xMinYMid meet" fill="none" strokeLinecap="round" className="live-icon h-full w-full">
      {tubes.map((t, i) => (
        <g key={t.x}>
          <path
            className="li-rise"
            style={{ ["--d" as string]: `${i * 0.14}s` }}
            d={`M${t.x + 5} ${t.y}h24v${158 - t.y}a12 12 0 0 1-24 0z`}
            fill={t.fill}
          />
          <path d={`M${t.x} 20v138a17 17 0 0 0 34 0V20M${t.x - 7} 20h48`} stroke="#0F1F4D" strokeWidth="3.5" />
        </g>
      ))}
    </svg>
  );
}

const fields = [
  {
    title: "Digital pathology",
    body: "Help for laboratories to read slides and track every sample.",
    names: "Aiforia and Algoscope",
    source: "Made by our partners",
    href: "/digital-pathology",
    tone: "bg-brand-soft text-ink",
    soft: "text-ink-body",
    rule: "border-ink/30",
    photo: "/digital-pathology-slide.webp",
  },
  {
    title: "Private AI",
    body: "Use AI on sensitive work without giving away private details.",
    names: "Privexa",
    source: "Built by us, available on request",
    href: "/privexa",
    tone: "bg-brand text-white",
    soft: "text-brand-tint",
    rule: "border-white/40",
    art: <PrivateAiArt />,
  },
  {
    title: "Clinical decisions",
    body: "Support for cervical screening teams, with a clinician deciding.",
    names: "CerviGrade",
    source: "Built by us, under clinical validation",
    href: "/cervigrade",
    tone: "bg-ink text-white",
    soft: "text-brand-tint",
    rule: "border-white/40",
    art: <DecisionArt />,
  },
  {
    title: "New diagnostics",
    body: "Better tests for sepsis, resistant infections, cancer and more.",
    names: "Six research areas",
    source: "Not available yet",
    href: "/pipeline",
    tone: "bg-leaf-soft text-ink",
    soft: "text-ink-body",
    rule: "border-ink/30",
    art: <DiagnosticsArt />,
  },
];

export function FourFields() {
  return (
    <section aria-labelledby="fields">
      <h2 id="fields" className="sr-only">
        What Translyx works on
      </h2>
      <ul className="four-fields grid sm:max-xl:grid-cols-2">
        {fields.map((f) => (
          <li
            key={f.title}
            data-live-group
            className={f.tone}
          >
            <Link href={f.href} className="group grid h-full grid-cols-[7.75rem_1fr] focus-visible:outline-offset-[-6px] sm:flex sm:flex-col">
              <div aria-hidden className={cn("sm:h-[220px]", f.photo ? "ff-photo relative" : "flex items-center pl-4 sm:block sm:px-7 sm:pt-9")}>
                {f.photo ? (
                  <Image src={f.photo} alt="" fill priority sizes="(min-width: 1280px) 36vw, (min-width: 640px) 60vw, 480px" className="object-cover" />
                ) : (
                  <div className="w-full max-sm:max-h-[120px] sm:h-full sm:max-w-[280px]">{f.art}</div>
                )}
              </div>
              <div className="flex flex-1 flex-col px-5 py-6 sm:px-7 sm:pb-9 sm:pt-7">
                <h3 className="text-[1.5rem] font-semibold sm:text-[1.75rem] leading-tight tracking-[-0.025em] underline-offset-4 group-hover:underline">
                  {f.title}
                </h3>
                <p className={cn("mb-3 mt-1.5 max-w-[32ch] sm:mb-6 sm:mt-2 text-[1.0625rem] leading-snug", f.soft)}>{f.body}</p>
                <p className={cn("mt-auto leading-snug sm:border-t sm:pt-4", f.rule)}>
                  <span className="font-semibold">{f.names}</span>
                  <span className={cn("mt-0.5 block text-[0.9375rem]", f.soft)}>{f.source}</span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
