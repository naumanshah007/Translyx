import { Section, Steps } from "@/components/site/blocks";

/** How Translyx helps an organisation try and adopt a partner product. */
export function Adoption({ title = "How we help you get started" }: { title?: string }) {
  return (
    <Section id="adoption" title={title} tone="soft">
      <Steps
        items={[
          { icon: "find", title: "See it", body: "We show you the product using your own way of working." },
          { icon: "clinician", title: "Check the fit", body: "We work through the questions your clinicians care about." },
          { icon: "approve", title: "Review the rules", body: "We go through regulatory status, data handling and local requirements." },
          { icon: "people", title: "Put it to work", body: "We support setup, training and the ongoing relationship." },
        ]}
      />
    </Section>
  );
}
