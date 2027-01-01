import { cn } from "@/lib/utils";

/** On/off chip used by the privacy demos. */
export function SwitchChip({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={`Keep ${label.toLowerCase()} private`}
      onClick={onToggle}
      className={cn(
        "flex min-h-[46px] items-center gap-2.5 rounded-lg border-[1.5px] pl-3.5 pr-[18px] text-base font-semibold text-ink transition-colors",
        on ? "border-brand bg-brand-soft" : "border-[#8A97BA] bg-white"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "flex h-[18px] w-8 items-center rounded-full px-[3px] transition-colors",
          on ? "justify-end bg-brand" : "justify-start bg-[#6B7899]"
        )}
      >
        <span className="h-3 w-3 rounded-full bg-white" />
      </span>
      {label}
    </button>
  );
}
