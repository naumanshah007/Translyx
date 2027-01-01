"use client";

import { useState } from "react";
import Image from "next/image";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { cn } from "@/lib/utils";

/** A glass slide with its label covered or shown. Fictional details, nothing is processed. */
export function SlideDemo() {
  const [shown, setShown] = useState(false);
  const fields = [
    { term: "Patient", value: "Aroha Williams" },
    { term: "Lab number", value: "P27-004518" },
  ];

  return (
    <div className="grid overflow-hidden rounded-[14px] bg-white shadow-[0_30px_60px_-30px_rgba(15,31,77,0.55)] md:grid-cols-[300px_1fr]">
      <div className="flex flex-col gap-6 p-6 sm:p-8">
        <dl className="space-y-4" aria-live="polite">
          {fields.map((f) => (
            <div key={f.term}>
              <dt className="text-[0.9375rem] text-ink-muted">{f.term}</dt>
              <dd
                className={cn(
                  "mt-1 w-fit rounded px-2 text-[1.25rem] font-semibold leading-[2rem] transition-colors",
                  shown ? "bg-caution-soft text-caution-ink" : "bg-ink text-white"
                )}
              >
                {shown ? f.value : "Covered"}
              </dd>
            </div>
          ))}
          <div>
            <dt className="text-[0.9375rem] text-ink-muted">Stain</dt>
            <dd className="mt-1 px-2 text-[1.25rem] font-semibold leading-[2rem]">H&amp;E</dd>
          </div>
        </dl>
        <button
          type="button"
          aria-pressed={shown}
          onClick={() => setShown((v) => !v)}
          className={buttonStyles({ variant: "secondary", className: "mt-auto" })}
        >
          {shown ? "Cover the label" : "Show the label"}
        </button>
      </div>
      <Image
        src="/digital-pathology-slide.webp"
        alt="Pink and purple stained tissue under a microscope"
        width={900}
        height={340}
        priority
        className="h-[280px] w-full object-cover md:h-[430px]"
      />
    </div>
  );
}
