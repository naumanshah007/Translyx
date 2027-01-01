import type { Metadata } from "next";
import { IconGrid, PageHero } from "@/components/site/blocks";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <PageHero
        title="We can’t find that page."
        lead={<p>It may have moved, or the link may be wrong. Try one of these instead.</p>}
        primary={{ label: "Go to the home page", href: "/" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
      <div className="mx-auto max-w-site px-4 pb-24 sm:px-6 lg:px-8">
        <IconGrid
          as="h2"
          columns={4}
          items={[
            { icon: "protect", title: "Privexa", href: "/privexa" },
            { icon: "pathway", title: "CerviGrade", href: "/cervigrade" },
            { icon: "slide", title: "Digital pathology", href: "/digital-pathology" },
            { icon: "people", title: "About Translyx", href: "/company" },
          ]}
        />
      </div>
    </>
  );
}
