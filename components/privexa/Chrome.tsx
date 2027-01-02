"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { container } from "@/components/site/blocks";
import { cn } from "@/lib/utils";

const links = [
  { label: "Overview", href: "/privexa" },
  { label: "Pathology slides", href: "/privexa/wsi" },
  { label: "Microsoft 365", href: "/privexa/microsoft-365" },
  { label: "Platform and API", href: "/privexa/platform" },
  { label: "Deployment", href: "/privexa/deployment" },
  { label: "Trust and status", href: "/trust" },
];

/** Secondary navigation shared by Privexa pages. */
export function PrivexaSubnav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Privexa"
      // On phones the right edge fades, so it is clear the row scrolls
      className="relative border-b border-brand-line after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-14 after:bg-gradient-to-l after:from-white sm:after:hidden"
    >
      <ul className={cn(container, "no-scrollbar flex gap-7 overflow-x-auto max-sm:pr-14")}>
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-[52px] items-center text-[0.9375rem] font-medium transition-colors focus-visible:outline-offset-[-3px]",
                  active ? "text-brand shadow-[inset_0_-3px_0_#2448B4]" : "text-ink-body hover:text-brand"
                )}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
