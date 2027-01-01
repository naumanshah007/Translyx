import { getImageProps } from "next/image";
import { cn } from "@/lib/utils";

const phone = {
  "/images/previews/privexa-overview.webp": { src: "/images/previews/privexa-overview-phone.webp", width: 975, height: 1630 },
  "/images/previews/cervigrade-review.webp": { src: "/images/previews/cervigrade-review-phone.webp", width: 975, height: 1943 },
} as const;

/**
 * A product screen with its own phone drawing, so the text stays readable on a
 * small screen. The browser downloads only the version it shows.
 */
export function ProductPicture({
  src,
  alt,
  priority,
  sizes,
  className,
}: {
  src: keyof typeof phone;
  alt: string;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  const { props: small } = getImageProps({ ...phone[src], alt, sizes: "100vw" });
  const { props: large } = getImageProps({ src, alt, width: 2160, height: 1290, priority, sizes });
  return (
    <picture>
      <source media="(max-width: 639px)" srcSet={small.srcSet ?? small.src} sizes="100vw" width={small.width} height={small.height} />
      {/* eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element -- alt is in the image props */}
      <img {...large} className={cn("h-auto w-full", className)} />
    </picture>
  );
}
