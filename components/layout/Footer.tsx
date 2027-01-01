import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { navigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { socialLinks } from "@/config/social";
import { BrandLogo } from "@/components/ui/Brand";

/** Footer columns come from the same navigation config as the header. */
const columns = navigation
  .filter((item) => item.groups)
  .flatMap((item) =>
    item.groups!.map((group) => ({ title: group.title ?? item.label, links: group.links }))
  );

const linkClass = "inline-flex min-h-[44px] items-center lg:min-h-[32px] text-ink-body hover:text-brand hover:underline";

export function Footer() {
  const linkedIn = socialLinks.find((s) => s.name === "LinkedIn")?.href;

  return (
    <footer className="border-t border-brand-line bg-white text-ink">
      <div className="mx-auto max-w-site px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid gap-x-10 gap-y-9 sm:gap-y-12 lg:grid-cols-[1.25fr_4fr]">
          <div>
            <BrandLogo markClassName="h-9" />
            <p className="mt-5 max-w-[28ch] text-ink-muted">{siteConfig.companyTagline}.</p>
            <p className="mt-5">{siteConfig.company.location}</p>
            <a href={`mailto:${siteConfig.company.email}`} className={linkClass}>
              {siteConfig.company.email}
            </a>
            {linkedIn && (
              <a href={linkedIn} target="_blank" rel="noopener noreferrer" className={`${linkClass} !flex`}>
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>

          {/* Phones: each group folds, so the footer stays short */}
          <div className="border-b border-brand-line sm:hidden">
            {columns.map((col) => (
              <details key={col.title} className="group border-t border-brand-line">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
                  {col.title}
                  <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <ul className="pb-4">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={`${linkClass} w-full`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          <div className="hidden gap-x-8 gap-y-10 sm:grid sm:grid-cols-3 xl:grid-cols-5">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="mb-3 text-base font-semibold tracking-normal">{col.title}</h2>
                <ul className="space-y-1">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={linkClass}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-4 pt-0 sm:mt-14 sm:border-t sm:border-brand-line sm:pt-7 text-[0.9375rem] text-ink-muted md:flex-row md:items-start md:justify-between">
          <p className="max-w-[75ch]">
            © {new Date().getFullYear()} {siteConfig.companyName}, registered in New Zealand. Aiforia and Algoscope are
            third-party products represented by Translyx. Other trademarks belong to their owners.
          </p>
          <div className="flex shrink-0 gap-6">
            <Link href="/trust" className={linkClass}>Trust</Link>
            <Link href="/privacy" className={linkClass}>Privacy</Link>
            <Link href="/terms" className={linkClass}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
