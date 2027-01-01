import Image from "next/image";
import { container } from "@/components/site/blocks";

/** One wide picture under a page heading. */
export function WidePicture({ src, alt, width, height, caption, position = "50% 50%" }: { src: string; alt: string; width: number; height: number; caption?: string; position?: string }) {
  return (
    <figure className={container}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        sizes="(min-width: 1360px) 1296px, 100vw"
        style={{ objectPosition: position }}
        className="h-[260px] w-full rounded-[14px] object-cover sm:h-[420px] lg:h-[560px]"
      />
      {caption && <figcaption className="mt-3 text-[0.9375rem] text-ink-muted">{caption}</figcaption>}
    </figure>
  );
}
