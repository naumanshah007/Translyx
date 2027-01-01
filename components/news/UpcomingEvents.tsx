import { Section } from "@/components/site/blocks";
import { eventTypeLabels, type UpcomingEvent } from "@/config/events";

export function UpcomingEvents({ events }: { events: UpcomingEvent[] }) {
  if (events.length === 0) return null;
  return (
    <Section
      id="events"
      tone="soft"
      layout="split"
      title="Events to watch"
      lead={<p>Listed for information only. It does not mean Translyx is attending or sponsoring. Check dates with the organiser.</p>}
    >
      <ul className="border-b border-brand-tint">
        {events.map((e) => (
          <li key={e.id} className="border-t border-brand-tint py-6">
            <h3 className="text-[1.375rem] font-semibold leading-tight tracking-[-0.02em]">
              <a href={e.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand hover:underline">
                {e.title}<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </h3>
            <p className="mt-1 font-semibold text-ink-body">{e.dateLabel.replace(" · ", ", ")}, {e.location}</p>
            <p className="mt-2 max-w-[65ch] text-ink-body">{e.description}</p>
            <p className="mt-2 text-[0.9375rem] text-ink-muted">{eventTypeLabels[e.type]}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
