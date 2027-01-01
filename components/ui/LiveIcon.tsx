"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Translyx live icons.
 *
 * Each icon plays one short movement that explains its meaning, once when it
 * scrolls into view and again when its group is hovered. Nothing loops, and
 * with "reduce motion" on, the finished drawing is shown straight away.
 * The finished drawing is the default state, so icons also work without JS.
 */

const d = (delay: number, extra?: React.CSSProperties) => ({ ["--d" as string]: `${delay}s`, ...extra }) as React.CSSProperties;
const from = (x: number, y: number, delay = 0) => d(delay, { ["--x" as string]: `${x}px`, ["--y" as string]: `${y}px` } as React.CSSProperties);

/** Stroke colours: ink by default, .b = brand blue, .g = green, .w = amber. */
const icons = {
  find: (
    <>
      <path d="M8 12h24M8 20h16M8 28h12" />
      <g className="li-shift b" style={from(-14, -12)}>
        <circle cx="30" cy="29" r="8" fill="#fff" />
        <path d="m36 35 6 6" />
      </g>
    </>
  ),
  protect: (
    <>
      <path d="M10 6h20l8 8v28H10z" />
      <path d="M30 6v8h8" />
      <path d="M16 20h9M16 36h12" />
      <path className="li-wipe b" strokeWidth="7" strokeLinecap="butt" d="M16 28h17" />
    </>
  ),
  approve: (
    <>
      <circle cx="24" cy="24" r="17" />
      <path className="li-draw g" pathLength={1} strokeWidth="3.5" d="m16 24.5 5.5 5.5L33 18.5" />
    </>
  ),
  restore: (
    <>
      <path className="li-draw b" pathLength={1} d="M12 18a14 14 0 1 1-2 9" />
      <path d="M12 8v10h10" />
      <circle className="li-pop g" style={d(0.9)} cx="24" cy="25" r="3.5" fill="currentColor" />
    </>
  ),
  record: (
    <>
      <path d="M9 7h30v34H9z" />
      <path className="li-draw b" pathLength={1} style={d(0.1)} d="M16 16h16" />
      <path className="li-draw b" pathLength={1} style={d(0.5)} d="M16 24h16" />
      <path className="li-draw b" pathLength={1} style={d(0.9)} d="M16 32h9" />
      <path className="li-draw g" pathLength={1} style={d(1.3)} d="m29 32 2.5 2.5L36 29" />
    </>
  ),
  policy: (
    <>
      <path d="M7 14h34M7 24h34M7 34h34" />
      <circle className="li-shift b" style={from(-16, 0)} cx="31" cy="14" r="4.5" fill="#fff" />
      <circle className="li-shift b" style={from(14, 0, 0.25)} cx="17" cy="24" r="4.5" fill="#fff" />
      <circle className="li-shift g" style={from(-12, 0, 0.5)} cx="28" cy="34" r="4.5" fill="#fff" />
    </>
  ),
  models: (
    <>
      <path className="li-draw" pathLength={1} d="M24 24 10 12M24 24l14-12M24 24v17" />
      <circle cx="24" cy="24" r="6" fill="#fff" />
      <circle className="li-pop b" style={d(0.5)} cx="10" cy="12" r="4" fill="currentColor" />
      <circle className="li-pop b" style={d(0.7)} cx="38" cy="12" r="4" fill="currentColor" />
      <circle className="li-pop g" style={d(0.9)} cx="24" cy="40" r="4" fill="currentColor" />
    </>
  ),
  chat: (
    <>
      <path d="M7 9h34v24H22l-9 8v-8H7z" />
      <path className="li-draw b" pathLength={1} d="M14 18h20" />
      <path className="li-draw b" pathLength={1} style={d(0.4)} d="M14 25h12" />
    </>
  ),
  image: (
    <>
      <path d="M7 9h34v30H7z" />
      <path d="m7 33 10-10 8 8 5-5 11 10" />
      <rect className="li-pop b" style={d(0.3)} x="27" y="13" width="9" height="9" fill="currentColor" />
    </>
  ),
  audio: (
    <g strokeWidth="3.5">
      <path className="li-rise" d="M9 20v8" />
      <path className="li-rise b" style={d(0.1)} d="M17 13v22" />
      <path className="li-rise" style={d(0.2)} d="M25 8v32" />
      <path className="li-rise b" style={d(0.3)} d="M33 15v18" />
      <path className="li-rise" style={d(0.4)} d="M41 20v8" />
    </g>
  ),
  slide: (
    <>
      <path d="M5 13h38v22H5z" />
      <path d="M16 13v22" />
      <path className="li-wipe b" strokeWidth="5" strokeLinecap="butt" d="M8 20h5M8 28h5" />
      <circle cx="26" cy="22" r="2.5" />
      <circle cx="35" cy="27" r="3" />
      <path className="li-scan g" d="M29.5 15.5v17" />
    </>
  ),
  cloud: (
    <>
      <path d="M14 36a8 8 0 0 1-1-16 12 12 0 0 1 23-2 9 9 0 0 1-1 18z" />
      <path className="li-shift b" style={from(0, 7)} d="M24 31V22m-4 4 4-4 4 4" />
    </>
  ),
  server: (
    <>
      <path d="M8 8h32v13H8zM8 27h32v13H8z" />
      <path className="b" d="M22 14.5h11M22 33.5h11" />
      <circle className="li-pop g" style={d(0.2)} cx="15" cy="14.5" r="2" fill="currentColor" />
      <circle className="li-pop g" style={d(0.6)} cx="15" cy="33.5" r="2" fill="currentColor" />
    </>
  ),
  lock: (
    <>
      <path className="li-shift b" style={from(0, -5)} d="M16 22v-6a8 8 0 0 1 16 0v6" />
      <path d="M10 22h28v19H10z" fill="#fff" />
      <path className="g" d="M24 29v5" strokeWidth="3.5" />
    </>
  ),
  api: (
    <>
      <path d="M16 12 5 24l11 12M32 12l11 12-11 12" />
      <path className="li-draw b" pathLength={1} d="m27 9-6 30" />
    </>
  ),
  pathway: (
    <>
      <path className="li-draw" pathLength={1} d="M24 10v8M24 18c0 8-12 5-12 14M24 18c0 8 12 5 12 14" />
      <circle cx="24" cy="8" r="4" fill="#fff" />
      <circle className="li-pop" style={d(0.7)} cx="12" cy="37" r="4.5" fill="#fff" />
      <circle className="li-pop g" style={d(1)} cx="36" cy="37" r="5" fill="currentColor" />
    </>
  ),
  clinician: (
    <>
      <circle cx="19" cy="14" r="7" />
      <path d="M6 41c0-9 5-14 13-14 3 0 5.5.8 7.5 2" />
      <path className="li-draw g" pathLength={1} strokeWidth="3.5" d="m28 36 4.5 4.5L42 30" />
    </>
  ),
  missing: (
    <>
      <path d="M9 7h30v34H9z" />
      <path d="M16 16h16M16 33h16" />
      <path className="li-blink w" strokeDasharray="3 4" d="M15 21.5h18v6H15z" />
    </>
  ),
  chart: (
    <>
      <path d="M7 41h34" />
      <path className="li-rise" strokeWidth="6" strokeLinecap="butt" d="M14 38V27" />
      <path className="li-rise b" strokeWidth="6" strokeLinecap="butt" style={d(0.15)} d="M24 38V18" />
      <path className="li-rise g" strokeWidth="6" strokeLinecap="butt" style={d(0.3)} d="M34 38V9" />
    </>
  ),
  globe: (
    <>
      <circle cx="22" cy="25" r="16" />
      <path d="M6 25h32M22 9c-9 9-9 23 0 32M22 9c9 9 9 23 0 32" />
      <path className="li-shift g" style={from(0, -8)} fill="#fff" d="M37 5a6 6 0 0 1 6 6c0 4-6 10-6 10s-6-6-6-10a6 6 0 0 1 6-6z" />
    </>
  ),
  tube: (
    <>
      <path className="li-rise b" strokeWidth="9" strokeLinecap="butt" d="M24 36V23" />
      <path d="M17 7v29a7 7 0 0 0 14 0V7M13 7h22" />
      <path className="g" d="M31 15h-5" />
    </>
  ),
  cube: (
    <>
      <path d="m24 5 16 9v19l-16 10L8 33V14z" />
      <path className="li-draw b" pathLength={1} d="m8 14 16 10 16-10M24 24v19" />
    </>
  ),
  resistance: (
    <>
      <rect x="6" y="18" width="24" height="12" rx="6" transform="rotate(-24 18 24)" />
      <path d="M9 17 6 13M17 13l-2-5M27 29l4 4M19 34l1 5" />
      <path className="li-draw b" pathLength={1} d="M36 8v32" strokeWidth="3.5" />
      <path className="li-pop g" style={d(0.6)} d="M42 19v10" />
    </>
  ),
  sepsis: (
    <>
      <circle cx="24" cy="24" r="18" />
      <path className="li-draw b" pathLength={1} d="M10 25h7l4-10 6 19 4-9h7" />
    </>
  ),
  cancer: (
    <>
      <circle cx="16" cy="16" r="7" />
      <circle cx="33" cy="15" r="6" />
      <circle cx="14" cy="33" r="6" />
      <circle cx="36" cy="35" r="5" />
      <circle className="li-pop b" style={d(0.3)} cx="25" cy="26" r="6" fill="currentColor" />
    </>
  ),
  heart: (
    <>
      <path d="M24 41S6 30 6 18a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 23-18 23z" />
      <path className="li-draw b" pathLength={1} d="M12 24h7l3-6 4 11 3-5h7" />
    </>
  ),
  hormone: (
    <>
      <path d="m17 10 9 5v10l-9 5-9-5V15z" />
      <path className="li-draw b" pathLength={1} d="m26 25 7 4v8" />
      <circle className="li-pop g" style={d(0.6)} cx="33" cy="40" r="3" fill="currentColor" />
      <circle className="b" cx="35" cy="11" r="3" />
      <path d="m26 15 6-3" />
    </>
  ),
  bedside: (
    <>
      <path d="M13 5h22v38H13z" />
      <path d="M18 11h12v12H18z" />
      <path className="li-draw b" pathLength={1} d="m20 19 3-4 2 3 3-4" />
      <path className="li-pop g" style={d(0.8)} d="M24 29v8" strokeWidth="4" />
    </>
  ),
  link: (
    <>
      <path className="li-shift" style={from(-5, 0)} d="M21 32h-5a8 8 0 0 1 0-16h5" />
      <path className="li-shift b" style={from(5, 0)} d="M27 16h5a8 8 0 0 1 0 16h-5" />
      <path className="li-draw g" pathLength={1} style={d(0.5)} d="M17 24h14" />
    </>
  ),
  bank: (
    <>
      <path d="M6 18 24 7l18 11zM7 41h34" />
      <path className="li-rise" d="M12 36V23" />
      <path className="li-rise b" style={d(0.15)} d="M20 36V23" />
      <path className="li-rise b" style={d(0.3)} d="M28 36V23" />
      <path className="li-rise" style={d(0.45)} d="M36 36V23" />
    </>
  ),
  flask: (
    <>
      <path d="M19 6v12L8 37a3 3 0 0 0 3 5h26a3 3 0 0 0 3-5L29 18V6M15 6h18" />
      <path className="b" d="M14 31h20" />
      <circle className="li-shift g" style={from(0, 7)} cx="22" cy="24" r="2" fill="currentColor" />
      <circle className="li-shift b" style={from(0, 9, 0.3)} cx="27" cy="18" r="1.8" fill="currentColor" />
    </>
  ),
  people: (
    <>
      <circle cx="17" cy="16" r="6" />
      <path d="M5 40c0-8 4-13 12-13s12 5 12 13" />
      <circle className="li-pop b" style={d(0.3)} cx="34" cy="18" r="5" />
      <path className="li-draw b" pathLength={1} style={d(0.5)} d="M33 28c6 0 10 4 10 11" />
    </>
  ),
  hospital: (
    <>
      <path d="M8 41V13h32v28M5 41h38M19 41v-8h10v8" />
      <path className="li-pop b" style={d(0.2)} d="M24 17v10M19 22h10" strokeWidth="3.5" />
    </>
  ),
  key: (
    <>
      <circle cx="15" cy="24" r="8" />
      <path className="li-draw b" pathLength={1} d="M23 24h19v6M34 24v5" />
    </>
  ),
} as const;

export type LiveIconName = keyof typeof icons;

/** Plays the li-* movements inside an element once on view, and again on hover. */
export function useLive<T extends Element>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const play = () => {
      el.removeAttribute("data-live");
      void el.getBoundingClientRect(); // restart the animation from the beginning
      el.setAttribute("data-live", "on");
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        play();
        seen.disconnect();
      },
      { threshold: 0.6 }
    );
    seen.observe(el);

    const group = el.closest<HTMLElement>("[data-live-group]");
    const onEnter = (e: PointerEvent) => e.pointerType === "mouse" && play();
    group?.addEventListener("pointerenter", onEnter);
    return () => {
      seen.disconnect();
      group?.removeEventListener("pointerenter", onEnter);
    };
  }, []);

  return ref;
}

export function LiveIcon({ name, className }: { name: LiveIconName; className?: string }) {
  const ref = useLive<SVGSVGElement>();

  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("live-icon h-14 w-14 shrink-0 text-ink", className)}
    >
      {icons[name]}
    </svg>
  );
}
