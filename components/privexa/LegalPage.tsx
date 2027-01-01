/** Simple readable layout for policy pages. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-site px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-[72px]">
      <h1 className="text-hero font-semibold">{title}</h1>
      <p className="mt-4 text-ink-muted">Last updated {updated}</p>
      <div className="mt-12 max-w-[70ch] space-y-9 text-[1.0625rem] leading-relaxed text-ink-body [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-[1.5rem] [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}
