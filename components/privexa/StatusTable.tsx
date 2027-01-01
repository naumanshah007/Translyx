import Link from "next/link";
import { modules } from "@/config/privexa";
import { StatusBadge } from "@/components/privexa/ui";

/** Every Privexa module, what it does, and how ready it is. */
export function StatusTable() {
  return (
    <ul className="border-b border-brand-line">
      {modules.map((m) => (
        <li key={m.id} id={m.id} className="grid scroll-mt-24 items-baseline gap-x-8 gap-y-2 border-t border-brand-line py-5 md:grid-cols-[minmax(0,15rem)_1fr_11.5rem]">
          <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.01em]">
            {m.href ? <Link href={m.href} className="-my-2.5 inline-flex min-h-[44px] items-center text-brand underline underline-offset-4 hover:text-ink">{m.name}</Link> : m.name}
          </h3>
          <p className="text-ink-body">{m.summary}</p>
          <StatusBadge status={m.status} />
        </li>
      ))}
    </ul>
  );
}
