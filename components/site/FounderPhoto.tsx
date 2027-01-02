/** Dr Ullah on stage, in two sizes so phones download the smaller one. */
export function FounderPhoto({ alt, sizes, priority = false, className }: { alt: string; sizes: string; priority?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- image resizing is switched off site-wide, so sizes are prepared by hand
    <img
      src="/images/leadership/ehsan-presenting.webp"
      srcSet="/images/leadership/ehsan-presenting-800.webp 800w, /images/leadership/ehsan-presenting.webp 1200w"
      sizes={sizes}
      width={1200}
      height={1600}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
}
