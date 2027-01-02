import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { statusMeta, type CapabilityStatus } from "@/config/privexa";
import { buttonStyles, type ButtonVariant } from "@/components/ui/buttonStyles";
import { cn } from "@/lib/utils";

/** Privexa design primitives — white base, deep red used sparingly. */

const statusDot: Record<CapabilityStatus, string> = {
  available: "bg-leaf",
  pilot: "bg-brand-light",
  technical: "bg-[#D98200]",
  controlled: "bg-brand",
  validation: "bg-[#D98200]",
  research: "bg-ink-muted",
};

export function StatusBadge({ status, className }: { status: CapabilityStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 whitespace-nowrap font-medium", className)}>
      <span className={cn("h-2.5 w-2.5 rounded-full", statusDot[status])} aria-hidden />
      {statusMeta[status].label}
    </span>
  );
}
