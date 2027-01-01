"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

import { BrandLogo } from "@/components/ui/Brand";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { navigation, type NavItem } from "@/config/navigation";
import { privexaLoginUrl } from "@/config/privexa";
import { cn } from "@/lib/utils";

const isActive = (item: NavItem, pathname: string) =>
  item.match.some((m) => pathname === m || pathname.startsWith(`${m}/`));

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);

  // The header speaks for the company. Only Privexa pages ask for a Privexa demo.
  const cta = pathname.startsWith("/privexa")
    ? { label: "Request a demo", href: "/privexa/demo" }
    : { label: "Talk to us", href: "/contact" };

  useEffect(() => setOpen(false), [pathname]);

  // While the phone menu is open: lock the page behind it and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-line bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-brand"
      >
        Skip to content
      </a>

      <div className="mx-auto flex min-h-[68px] max-w-site items-center justify-between gap-10 px-4 sm:px-6 lg:min-h-[76px] lg:px-8">
        <BrandLogo markClassName="h-9 lg:h-[42px]" className="shrink-0" />

        <nav className="hidden flex-1 items-center gap-8 lg:flex" aria-label="Main">
          {navigation.map((item) =>
            item.groups ? (
              <NavDropdown key={item.label} item={item} active={isActive(item, pathname)} />
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                aria-current={pathname === item.href ? "page" : undefined}
                className={cn(
                  "flex min-h-[76px] items-center text-base font-medium text-ink transition-colors hover:text-brand",
                  isActive(item, pathname) && "shadow-[inset_0_-3px_0_#2448B4]"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden shrink-0 items-center gap-7 lg:flex">
          {privexaLoginUrl && (
            <a
              href={privexaLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center text-base font-semibold text-brand hover:text-ink"
            >
              Privexa sign in<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          <Link href={cta.href} className={buttonStyles()}>
            {cta.label}
          </Link>
        </div>

        <button
          ref={menuButton}
          type="button"
          className="min-h-[44px] rounded-lg border-[1.5px] border-brand-tint px-4 text-base font-semibold text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="phone-menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <div
        id="phone-menu"
        hidden={!open}
        className="h-[calc(100dvh-69px)] overflow-y-auto border-t border-brand-line bg-white px-4 pb-10 pt-2 sm:px-6 lg:hidden"
      >
        <nav aria-label="Main">
          {navigation.map((item) =>
            item.groups ? (
              <details key={item.label} className="group border-b border-brand-line">
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between text-[1.5rem] font-semibold tracking-[-0.02em] text-ink [&::-webkit-details-marker]:hidden">
                  {item.label}
                  <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <div className="space-y-5 pb-6">
                  {item.groups.map((group, i) => (
                    <div key={group.title ?? i}>
                      {group.title && <p className="mb-1 text-base font-medium text-ink-muted">{group.title}</p>}
                      <ul>
                        {group.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => setOpen(false)}
                              className="flex min-h-[48px] items-center text-[1.125rem] font-medium text-ink"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                onClick={() => setOpen(false)}
                className="flex min-h-[64px] items-center border-b border-brand-line text-[1.5rem] font-semibold tracking-[-0.02em] text-ink"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
        <div className="mt-8 grid gap-3">
          <Link href={cta.href} onClick={() => setOpen(false)} className={buttonStyles({ size: "lg" })}>
            {cta.label}
          </Link>
          {privexaLoginUrl && (
            <a
              href={privexaLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({ variant: "secondary", size: "lg" })}
            >
              Sign in to Privexa<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
