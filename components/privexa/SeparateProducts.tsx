import Link from "next/link";

import { StatusBadge } from "@/components/privexa/ui";
import { CheckList } from "@/components/site/blocks";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { LiveIcon } from "@/components/ui/LiveIcon";
import { privexaLoginUrl, separateProducts } from "@/config/privexa";

/** Privexa's parts as products of their own, then the full platform. */
export function SeparateProducts() {
  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {separateProducts.map((p) => (
          <li key={p.id} id={p.id} data-live-group className="flex scroll-mt-24 flex-col rounded-[14px] bg-white p-6 sm:p-9">
            <div className="flex items-start justify-between gap-5">
              <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.025em]">{p.name}</h3>
              <LiveIcon name={p.icon} className="h-12 w-12 shrink-0 lg:h-14 lg:w-14" />
            </div>
            <p className="mb-6 mt-2 max-w-[36ch] text-[1.125rem] leading-snug text-ink-body">{p.body}</p>
            <CheckList items={p.points} />
            <div className="mt-auto pt-7">
              <div className="flex min-h-[44px] flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-brand-line pt-4">
                <StatusBadge status={p.status} />
                {p.signIn && (
                  <a href={p.signIn} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: "text" })}>
                    Sign in<span className="sr-only"> to {p.name} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-[14px] bg-ink p-6 text-white sm:p-9 md:flex-row md:items-center lg:mt-6">
        <div>
          <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.025em]">The full Privexa platform</h3>
          <p className="mt-2 max-w-[56ch] text-[1.125rem] leading-snug text-brand-tint">
            Brings the parts together in one place, with shared rules, approved models and one record of every request.
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
          <Link href="/privexa/demo" className={buttonStyles({ variant: "inverse" })}>Request a demo</Link>
          {privexaLoginUrl && (
            <a href={privexaLoginUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles({ variant: "inverse-outline" })}>
              Sign in<span className="sr-only"> to the full Privexa platform (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </>
  );
}
