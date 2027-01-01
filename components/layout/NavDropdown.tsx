"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

import type { NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

/**
 * Desktop menu. Opens on click or hover, closes on Escape, on leaving, and
 * after navigation. The trigger is a real button, so it works from the keyboard.
 */
export function NavDropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const openedByHover = useRef(false);
  const panelId = useId();
  const pathname = usePathname();
  const groups = item.groups ?? [];
  const wide = groups.length > 1;

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  return (
    <div
      ref={root}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse" || open) return;
        openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      className={cn(!wide && "relative")}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          // A mouse click right after hover should keep the menu open, not close it.
          if (openedByHover.current) {
            openedByHover.current = false;
            setOpen(true);
          } else {
            setOpen((v) => !v);
          }
        }}
        className={cn(
          "flex min-h-[76px] items-center gap-1.5 text-base font-medium text-ink transition-colors hover:text-brand",
          active && "shadow-[inset_0_-3px_0_#2448B4]"
        )}
      >
        {item.label}
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={cn(
          "absolute top-full z-50 border-brand-line bg-white",
          wide
            ? "inset-x-0 border-y shadow-[0_28px_40px_-32px_rgba(15,31,77,0.45)]"
            : "left-0 w-[300px] rounded-b-lg border shadow-[0_28px_40px_-28px_rgba(15,31,77,0.45)]"
        )}
      >
        <div className={cn(wide ? "mx-auto grid max-w-site grid-cols-3 gap-12 px-8 py-9" : "p-3")}>
          {groups.map((group, i) => (
            <div key={group.title ?? i}>
              {group.title && <p className="mb-2 px-3 text-base font-semibold text-ink-muted">{group.title}</p>}
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={pathname === link.href ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-brand-soft"
                    >
                      <span className="block text-base font-semibold text-ink">{link.label}</span>
                      {link.description && (
                        <span className="block text-[0.9375rem] leading-snug text-ink-muted">{link.description}</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
