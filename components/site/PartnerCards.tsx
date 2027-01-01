import Image from "next/image";
import Link from "next/link";

const partners = [
  {
    name: "Aiforia",
    href: "/products/aiforia",
    body: "AI-assisted digital pathology. We are an authorised partner for New Zealand.",
    src: "/images/partners/aiforia-clinical.webp",
    alt: "Stained tissue with Aiforia's analysis drawn over the cells",
    width: 720,
    height: 457,
  },
  {
    name: "Algoscope",
    href: "/products/algoscope",
    body: "Tracks each sample from surgery to the pathology lab. Partnership being finalised.",
    src: "/images/partners/algoscope-voxelpath.webp",
    alt: "Algoscope VoxelPath workstation for examining specimens",
    width: 768,
    height: 597,
  },
];

/** The two partner products, picture first. */
export function PartnerCards({ as: Heading = "h3" }: { as?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
      {partners.map((p) => (
        <li key={p.name}>
          <Link href={p.href} className="group block rounded-[14px]">
            <Image
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-[240px] w-full rounded-[14px] object-cover sm:h-[340px]"
            />
            <Heading className="mt-5 text-[1.5rem] font-semibold tracking-[-0.02em] group-hover:text-brand group-hover:underline">
              {p.name}
            </Heading>
            <p className="mt-1 text-ink-body">{p.body}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
