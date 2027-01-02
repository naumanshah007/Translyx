import Link from "next/link";

import { ProductPicture } from "@/components/site/ProductPicture";
import { buttonStyles, type ButtonVariant } from "@/components/ui/buttonStyles";
import { LiveIcon, type LiveIconName } from "@/components/ui/LiveIcon";
import { cn } from "@/lib/utils";

/**
 * Layout blocks shared by every page. White ground, solid colour shapes for
 * contrast, thin rules instead of boxes.
 */

export const container = "mx-auto max-w-site px-4 sm:px-6 lg:px-8";

export interface Action {
  label: string;
  href: string;
  external?: boolean;
}

export function ActionLink({
  action,
  variant = "primary",
  size = "md",
  className,
}: {
  action: Action;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const cls = buttonStyles({ variant, size, className });
  if (action.external) {
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {action.label}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  // Plain anchors for same-page jumps; Link everywhere else.
  return action.href.startsWith("#") ? (
    <a href={action.href} className={cls}>{action.label}</a>
  ) : (
    <Link href={action.href} className={cls}>{action.label}</Link>
  );
}

export function PageHero({
  title,
  lead,
  primary,
  secondary,
  note,
  children,
}: {
  title: string;
  lead: React.ReactNode;
  primary?: Action;
  secondary?: Action;
  /** Status or safety line that must sit next to the claim. */
  note?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <>
      <section
        className={cn(
          container,
          "grid items-end gap-x-16 gap-y-8 pb-12 pt-10 sm:pt-16 lg:grid-cols-12 lg:pb-16 lg:pt-[72px]"
        )}
      >
        <h1 className="text-balance text-hero font-semibold lg:col-span-8">{title}</h1>
        <div className="lg:col-span-4">
          <div className="text-[1.1875rem] leading-normal text-ink-body">{lead}</div>
          {(primary || secondary) && (
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              {primary && <ActionLink action={primary} size="lg" className="max-sm:grow" />}
              {secondary && <ActionLink action={secondary} variant="text" />}
            </div>
          )}
          {note && <div className="mt-6 text-[0.9375rem] leading-relaxed text-ink-muted">{note}</div>}
        </div>
      </section>
      {children}
    </>
  );
}

/** A picture standing on two solid colour halves. */
export function SplitStage({
  tone = "blue",
  children,
  caption,
}: {
  tone?: "blue" | "green";
  children: React.ReactNode;
  caption?: string;
}) {
  return (
    <figure>
      <div
        className={cn(
          "py-8 sm:py-12 lg:py-16",
          tone === "blue"
            ? "bg-[linear-gradient(90deg,#EDF2FC_50%,#2448B4_50%)]"
            : "bg-[linear-gradient(90deg,#E6F3D8_50%,#0F1F4D_50%)]"
        )}
      >
        <div className={cn(container, "lg:px-16")}>{children}</div>
      </div>
      {caption && (
        <figcaption className={cn(container, "pt-4 text-[0.9375rem] text-ink-muted")}>{caption}</figcaption>
      )}
    </figure>
  );
}

export function Preview({ src, alt, priority }: { src: React.ComponentProps<typeof ProductPicture>["src"]; alt: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_30px_60px_-30px_rgba(15,31,77,0.55)]">
      <ProductPicture src={src} alt={alt} priority={priority} sizes="(min-width: 1024px) 1200px, 100vw" />
    </div>
  );
}

export function Section({
  id,
  title,
  lead,
  children,
  layout = "stack",
  tone = "white",
  className,
}: {
  id: string;
  title: string;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  /** stack: heading above. split: heading left, content right. */
  layout?: "stack" | "split";
  tone?: "white" | "soft" | "ink";
  className?: string;
}) {
  const filled = tone !== "white";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className={cn(
        "scroll-mt-20",
        filled ? "py-16 lg:py-24" : "py-14 lg:py-20",
        tone === "soft" && "bg-brand-soft",
        tone === "ink" && "bg-ink text-white",
        className
      )}
    >
      <div className={cn(container, layout === "split" && "grid gap-x-16 gap-y-9 lg:grid-cols-12")}>
        <div className={cn(layout === "split" ? "lg:col-span-4" : "max-w-[46rem]")}>
          <h2 id={`${id}-h`} className="text-balance text-title font-semibold">{title}</h2>
          {lead && (
            <div className={cn("mt-5 space-y-4 text-[1.125rem] leading-relaxed", tone === "ink" ? "text-brand-tint" : "text-ink-body")}>
              {lead}
            </div>
          )}
        </div>
        {children && <div className={cn(layout === "split" ? "min-w-0 lg:col-span-8" : "mt-10 lg:mt-12")}>{children}</div>}
      </div>
    </section>
  );
}

export interface IconItem {
  icon: LiveIconName;
  title: string;
  body?: React.ReactNode;
  href?: string;
  meta?: string;
}

/** Live icon, heading, one or two lines. No boxes: space and rules do the work. */
export function IconGrid({ items, columns = 3, as: Heading = "h3" }: { items: IconItem[]; columns?: 2 | 3 | 4 | 5; as?: "h2" | "h3" }) {
  return (
    <ul
      className={cn(
        "grid gap-x-10 gap-y-9 sm:grid-cols-2 sm:gap-y-12",
        columns === 3 && "md:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        columns === 5 && "md:grid-cols-3 lg:grid-cols-5 lg:gap-x-7"
      )}
    >
      {items.map((item) => {
        const inner = (
          <>
            <LiveIcon name={item.icon} className="h-12 w-12 sm:h-16 sm:w-16" />
            <div>
              <Heading className={cn("text-[1.375rem] font-semibold leading-tight tracking-[-0.02em] max-sm:pt-2.5 sm:mt-5", item.href && "group-hover:text-brand group-hover:underline")}>
              {item.title}
            </Heading>
            {item.body && <p className="mt-2 max-w-[36ch] text-ink-body">{item.body}</p>}
            {item.meta && <p className="mt-2 text-[0.9375rem] font-medium text-ink-muted">{item.meta}</p>}
            </div>
          </>
        );
        return (
          <li key={item.title} data-live-group>
            {item.href ? (
              <Link href={item.href} className="group grid grid-cols-[3rem_1fr] gap-x-5 rounded-lg sm:block">{inner}</Link>
            ) : (
              <div className="grid grid-cols-[3rem_1fr] gap-x-5 sm:block">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** A real sequence: numbered, joined by one line. */
export function Steps({ items, tone = "light" }: { items: { title: string; body: string; icon?: LiveIconName }[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol className={cn("grid gap-x-8 gap-y-7 sm:grid-cols-2 sm:gap-y-10", items.length === 3 ? "lg:grid-cols-3" : items.length === 4 || items.length === 8 ? "lg:grid-cols-4" : "lg:grid-cols-5")}>
      {items.map((s, i) => (
        <li key={s.title} data-live-group className={cn("border-t-2 pt-5 max-sm:grid max-sm:grid-cols-[2rem_1fr_auto] max-sm:gap-x-2", dark ? "border-white" : "border-ink")}>
          {/* Phones: number, words and icon share one row */}
          <div className="flex items-center justify-between max-sm:contents">
            <span className={cn("text-[1.75rem] font-semibold leading-none tracking-[-0.03em]", dark ? "text-leaf-bright" : "text-brand")}>{i + 1}</span>
            {s.icon && !dark && <LiveIcon name={s.icon} className="h-12 w-12 max-sm:order-3 max-sm:h-10 max-sm:w-10" />}
          </div>
          <div className="max-sm:order-2">
            <h3 className="text-[1.375rem] font-semibold leading-tight tracking-[-0.02em] sm:mt-5">{s.title}</h3>
            <p className={cn("mt-1.5 sm:mt-2", dark ? "text-brand-tint" : "text-ink-body")}>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Term and explanation rows separated by rules. */
export function RuleList({ items, tone = "light" }: { items: { title: React.ReactNode; body?: React.ReactNode }[]; tone?: "light" | "dark" }) {
  return (
    <dl className={cn("border-b", tone === "dark" ? "border-white/25" : "border-brand-line")}>
      {items.map((item, i) => (
        <div key={i} className={cn("grid gap-x-8 gap-y-1 border-t py-[18px] sm:grid-cols-[minmax(0,15rem)_1fr]", tone === "dark" ? "border-white/25" : "border-brand-line")}>
          <dt className="font-semibold">{item.title}</dt>
          {item.body && <dd className={tone === "dark" ? "text-brand-tint" : "text-ink-body"}>{item.body}</dd>}
        </div>
      ))}
    </dl>
  );
}

/** Ticked or crossed list. */
export function CheckList({ items, no, columns }: { items: string[]; no?: boolean; columns?: boolean }) {
  return (
    <ul className={cn("grid gap-x-10 gap-y-3", columns && "sm:grid-cols-2")}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <svg viewBox="0 0 20 20" aria-hidden fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={cn("mt-1 h-5 w-5 shrink-0", no ? "stroke-current" : "stroke-leaf")}>
            <path d={no ? "M5 5l10 10M15 5 5 15" : "m4 10.5 4 4 8-9"} />
          </svg>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Solid blocks showing how something flows from one party to the next. */
export function FlowStrip({ items, label }: { items: { title: string; body: string; detail?: React.ReactNode }[]; label: string }) {
  const tones = ["bg-brand-soft text-ink", "bg-brand text-white", "bg-ink text-white"];
  return (
    <ol aria-label={label} className="grid md:grid-cols-3">
      {items.map((item, i) => (
        <li
          key={item.title}
          className={cn(
            "relative px-4 py-10 sm:px-6 md:min-h-[250px] md:px-10 md:py-12",
            tones[i],
            i === 0 && "md:pl-[max(1.5rem,calc((100vw-1360px)/2+2rem))]",
            i === 2 && "md:pr-[max(1.5rem,calc((100vw-1360px)/2+2rem))]"
          )}
        >
          <h2 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.025em]">{item.title}</h2>
          <p className={cn("mt-3 max-w-[34ch] text-[1.0625rem]", i === 0 ? "text-ink-body" : "text-brand-tint")}>{item.body}</p>
          {item.detail && <div className="mt-6">{item.detail}</div>}
          {i < 2 && (
            <span
              aria-hidden
              className={cn(
                "absolute bottom-0 left-1/2 z-10 h-7 w-7 -translate-x-1/2 translate-y-1/2 rotate-45 md:bottom-auto md:left-auto md:right-0 md:top-1/2 md:-translate-y-1/2 md:translate-x-1/2",
                i === 0 ? "bg-brand-soft" : "bg-brand"
              )}
            />
          )}
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-b border-brand-line">
      {items.map((f) => (
        <details key={f.q} className="group border-t border-brand-line">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-[1.1875rem] font-semibold leading-snug [&::-webkit-details-marker]:hidden">
            {f.q}
            <svg viewBox="0 0 20 20" aria-hidden className="h-5 w-5 shrink-0 stroke-brand" strokeWidth="2.5" strokeLinecap="round">
              <path d="M3 10h14" />
              <path d="M10 3v14" className="origin-center transition-transform group-open:scale-y-0" />
            </svg>
          </summary>
          <p className="max-w-[68ch] pb-6 text-ink-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** For regulatory and intended-use wording that readers must not miss. */
export function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <aside className="rounded-[14px] bg-[#FFF4D9] p-6 text-caution-ink sm:p-9">
      <h2 className="text-[1.375rem] font-semibold tracking-[-0.02em]">{title}</h2>
      <div className="mt-3 max-w-[75ch] space-y-3 leading-relaxed">{children}</div>
    </aside>
  );
}

export function ClosingCta({
  title,
  body = "We usually reply within two business days.",
  primary = { label: "Request a demo", href: "/privexa/demo" },
  secondary,
}: {
  title: string;
  body?: string;
  primary?: Action;
  secondary?: Action;
}) {
  return (
    <section aria-label={title} className="bg-brand text-white">
      <div className={cn(container, "flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end lg:py-[88px]")}>
        <div>
          <h2 className="max-w-[15em] text-balance text-product font-semibold">{title}</h2>
          <p className="mt-5 max-w-[46ch] text-[1.1875rem] text-brand-tint">{body}</p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row md:flex-col lg:flex-row">
          <ActionLink action={primary} variant="inverse" size="lg" />
          {secondary && <ActionLink action={secondary} variant="inverse-outline" size="lg" />}
        </div>
      </div>
    </section>
  );
}

/** Structured data for search engines. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
