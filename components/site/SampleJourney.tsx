"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { container } from "@/components/site/blocks";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { cn } from "@/lib/utils";

/**
 * One tissue sample, followed from surgery to a shared slide as the page
 * scrolls. The same label and the same tissue stay on stage throughout, which
 * is the point of the story: the name has to stay with the sample, until the
 * moment it has to come off. All words live in the list, so the drawing is
 * decoration for assistive technology. Styles are in globals.css (.sj-*).
 */

const steps = [
  {
    place: "In surgery",
    title: "It starts with a name.",
    body: "Tissue is removed and put in a labelled pot. From here on, the sample and the name must never be separated.",
    product: "Algoscope",
    role: "Records each sample’s journey from the operating room to the lab.",
    status: "Made by Algoscope. Partnership being finalised.",
    href: "/products/algoscope",
  },
  {
    place: "At the lab bench",
    title: "Measured, and still matched.",
    body: "The sample is photographed, measured and weighed. A person confirms each result, and every step gets a time.",
    product: "VoxelPath by Algoscope",
    role: "A workstation that keeps the record with the sample.",
    status: "Made by Algoscope. Partnership being finalised.",
    href: "/products/algoscope#modules",
  },
  {
    place: "On the screen",
    title: "A thin slice, seen up close.",
    body: "A slice of the tissue becomes a digital slide. AI can mark and measure what it finds. The pathologist checks it and decides.",
    product: "Aiforia",
    role: "Marks and measures directly on the slide.",
    status: "Made by Aiforia. We are an authorised partner for New Zealand.",
    href: "/products/aiforia",
  },
  {
    place: "Before it is shared",
    title: "Now the name comes off.",
    body: "Research and teaching need the tissue, not the person. The label is covered on a new copy, and a reviewer approves that copy before it leaves.",
    product: "Privexa for pathology slides",
    role: "Covers the label, the overview photo and the hidden file details.",
    status: "Built by us. Under validation.",
    href: "/privexa/wsi",
  },
];

const TISSUE = "M-78 4C-84-34-52-60-14-56 14-53 30-66 54-50 82-31 86 4 70 30 56 54 26 50 4 58-30 70-72 44-78 4Z";

/** The pale openings in the tissue picture, which the "AI" outlines. */
const openings = [
  { cx: 415, cy: 229, rx: 33, ry: 24, turn: -10 },
  { cx: 506, cy: 259, rx: 33, ry: 25, turn: 12 },
  { cx: 436, cy: 284, rx: 24, ry: 18, turn: 0 },
  { cx: 409, cy: 332, rx: 27, ry: 22, turn: 20 },
];

function Tick({ x, y }: { x: number; y: number }) {
  return <path d={`m${x} ${y} 6 6 12-13`} fill="none" stroke="#8BD34A" strokeWidth="5" />;
}

function Stage({ step }: { step: number }) {
  return (
    <svg data-step={step} viewBox="0 0 640 560" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="sj-stage h-full w-full">
      <defs>
        <clipPath id="sj-tissue">
          <path d={TISSUE} />
        </clipPath>
      </defs>

      {/* Surgery: the pot */}
      <g className="sj-only-0">
        <rect x="156" y="78" width="328" height="62" rx="12" fill="#2448B4" />
        <path d="M172 140h296v314a44 44 0 0 1-44 44H216a44 44 0 0 1-44-44z" fill="#fff" />
        <path d="M188 196h264v256a32 32 0 0 1-32 32H220a32 32 0 0 1-32-32z" fill="#CBD9F7" />
      </g>

      {/* Lab bench: lamp, light and board */}
      <g className="sj-only-1">
        <path d="M160 92 44 452h328L256 92z" fill="#fff" opacity="0.1" />
        <rect x="44" y="446" width="328" height="12" rx="6" fill="#8FABF2" />
        <path d="M208 0v44" stroke="#8FABF2" strokeWidth="12" />
        <rect x="140" y="40" width="136" height="54" rx="12" fill="#fff" />
        <circle cx="208" cy="67" r="15" fill="#2448B4" />
      </g>

      {/* Slide: the glass */}
      <g className="sj-glass">
        <rect x="16" y="146" width="608" height="268" rx="14" fill="#fff" />
        <path d="M30 146h222v268H30a14 14 0 0 1-14-14V160a14 14 0 0 1 14-14Z" fill="#CBD9F7" />
      </g>

      {/* The tissue: one shape for the whole story */}
      <g className="sj-tissue">
        <path d={TISSUE} fill="#DE8FAE" />
        <path d="M-50 2c20-24 44 10 66-12s34-8 42 4M-36 30c18-8 36 8 58-4" stroke="#B85C84" strokeWidth="4" className="sj-folds" />
        <g clipPath="url(#sj-tissue)" className="sj-micro">
          <image href="/digital-pathology-slide.webp" x="-170" y="-66" width="360" height="136" preserveAspectRatio="xMidYMid slice" />
        </g>
      </g>

      {/* Lab bench: measurement and record */}
      <g className="sj-only-1" fontWeight="600" fontSize="25" fill="#fff">
        <path d="M96 418h224M96 406v24M320 406v24" stroke="#8BD34A" strokeWidth="4" className="sj-draw" pathLength={1} />
        <rect x="160" y="400" width="96" height="36" rx="6" fill="#0F1F4D" />
        <text x="208" y="427" textAnchor="middle">41 mm</text>
        <Tick x={398} y={283} />
        <text x="430" y="292">Received</text>
        <Tick x={398} y={333} />
        <text x="430" y="342">Photographed</text>
        <Tick x={398} y={383} />
        <text x="430" y="392">Measured</text>
      </g>

      {/* Screen: areas marked for the pathologist */}
      <g className="sj-only-2">
        {openings.map((o) => (
          <g key={o.cx} transform={`rotate(${o.turn} ${o.cx} ${o.cy})`}>
            <ellipse cx={o.cx} cy={o.cy} rx={o.rx} ry={o.ry} stroke="#fff" strokeWidth="9" />
            <ellipse cx={o.cx} cy={o.cy} rx={o.rx} ry={o.ry} stroke="#2F6E00" strokeWidth="5" className="sj-draw" pathLength={1} />
          </g>
        ))}
        <text x="320" y="468" textAnchor="middle" fontSize="27" fontWeight="600" fill="#fff">Marked for a pathologist to check</text>
      </g>

      {/* The label: stays with the sample, then is covered */}
      <g className="sj-label">
        <rect width="212" height="100" rx="10" fill="#fff" stroke="#0F1F4D" strokeWidth="3" />
        <text x="15" y="44" fontSize="24.5" fontWeight="700" fill="#0F1F4D">Aroha Williams</text>
        <text x="15" y="77" fontSize="22" fontWeight="500" fill="#34426B">P27-004518</text>
        <g className="sj-cover">
          <rect x="-2" y="-2" width="216" height="104" rx="11" fill="#0F1F4D" />
        </g>
        <text x="106" y="60" textAnchor="middle" fontSize="26" fontWeight="600" fill="#fff" className="sj-covered">Covered</text>
      </g>

      {/* Share: a person approves */}
      <g className="sj-only-3">
        <g className="sj-pop">
          <circle cx="600" cy="156" r="34" fill="#2F6E00" stroke="#E6F3D8" strokeWidth="8" />
          <path d="m585 157 10 10 20-22" stroke="#fff" strokeWidth="6" />
        </g>
        <text x="320" y="468" textAnchor="middle" fontSize="27" fontWeight="600" fill="#0F1F4D">Approved by a reviewer</text>
      </g>
    </svg>
  );
}

export function SampleJourney() {
  const [step, setStep] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    // A line two thirds down the window decides which step is being read.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(items.indexOf(e.target));
      },
      { rootMargin: "-66% 0px -34% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="journey" aria-labelledby="journey-h" className="scroll-mt-20">
      <div className={cn(container, "grid gap-x-16 gap-y-4 border-t border-brand-line py-12 lg:grid-cols-12 lg:py-16")}>
        <h2 id="journey-h" className="text-balance text-product font-semibold lg:col-span-7">
          Follow one sample
        </h2>
        <p className="text-[1.1875rem] leading-normal text-ink-body lg:col-span-5">
          A patient’s name has to stay with their sample all the way to a diagnosis. Then it has to come off before the slide
          is shared.
        </p>
      </div>

      <div className="sj">
        <div className="sj-pin" data-step={step}>
          <div className="sj-art">
            <Stage step={step} />
          </div>
        </div>
        <ol ref={list} className="sj-steps">
          {steps.map((s, i) => (
            <li key={s.place} className="sj-step" aria-current={step === i ? "step" : undefined}>
              <div className="max-w-[34rem]">
                <p className="text-[1.0625rem] font-semibold text-brand">{s.place}</p>
                <h3 className="mt-2 text-balance text-title font-semibold">{s.title}</h3>
                <p className="mt-4 text-[1.1875rem] leading-relaxed text-ink-body">{s.body}</p>
                <div className="mt-6 border-t border-brand-line pt-5">
                  <p className="text-[1.1875rem] font-semibold">{s.product}</p>
                  <p className="mt-1 text-ink-body">{s.role}</p>
                  <p className="mt-1 text-[0.9375rem] text-ink-muted">{s.status}</p>
                  <Link href={s.href} className={buttonStyles({ variant: "text", className: "mt-1" })}>
                    See {s.product}
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p className={cn(container, "pt-6 text-[0.9375rem] leading-relaxed text-ink-muted")}>
        Illustration with a made-up patient. These are separate products from different companies. They are not sold as one
        connected system.
      </p>
    </section>
  );
}
