"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { buttonStyles } from "@/components/ui/buttonStyles";
import { choice, choiceOff, choiceOn, field } from "@/components/ui/fieldStyles";
import { newsRegionLabel, newsRegions, newsTopicLabel, newsTopics, type NewsItem, type NewsRegion } from "@/config/news";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 8;

const isRegion = (v: string | null): v is NewsRegion => newsRegions.some((r) => r.value === v);

/** Reads ?region and ?topic. Kept in its own Suspense boundary so the list still renders on the server. */
function UrlFilterSync({ onParams }: { onParams: (region: NewsRegion | "all", topic: string) => void }) {
  const params = useSearchParams();
  const region = params.get("region");
  const topic = params.get("topic");
  useEffect(() => onParams(isRegion(region) ? region : "all", topic ?? "all"), [region, topic, onParams]);
  return null;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric", timeZone: "Pacific/Auckland" });

export function NewsList({ items }: { items: NewsItem[] }) {
  const [region, setRegion] = useState<NewsRegion | "all">("all");
  const [topic, setTopic] = useState("all");
  const [count, setCount] = useState(PAGE_SIZE);

  const onParams = useCallback((r: NewsRegion | "all", t: string) => {
    setRegion(r);
    setTopic(t);
  }, []);

  const change = (nextRegion: NewsRegion | "all", nextTopic: string) => {
    setRegion(nextRegion);
    setTopic(nextTopic);
    setCount(PAGE_SIZE);
    const params = new URLSearchParams(window.location.search);
    if (nextRegion === "all") params.delete("region");
    else params.set("region", nextRegion);
    if (nextTopic === "all") params.delete("topic");
    else params.set("topic", nextTopic);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
  };

  const filtered = useMemo(
    () => items.filter((i) => (region === "all" || i.region === region) && (topic === "all" || i.topics.includes(topic))),
    [items, region, topic]
  );
  const visible = filtered.slice(0, count);
  const regions: { value: NewsRegion | "all"; label: string }[] = [{ value: "all", label: "Everywhere" }, ...newsRegions];

  return (
    <div>
      <Suspense fallback={null}>
        <UrlFilterSync onParams={onParams} />
      </Suspense>

      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 border-b-2 border-ink pb-6">
        <div role="group" aria-label="Filter by region" className="flex flex-wrap gap-2.5">
          {regions.map((r) => (
            <button key={r.value} type="button" aria-pressed={region === r.value} onClick={() => change(r.value, topic)} className={cn(choice, region === r.value ? choiceOn : choiceOff)}>
              {r.label}
            </button>
          ))}
        </div>
        <label className="w-full sm:w-64">
          <span className="sr-only">Filter by topic</span>
          <select value={topic} onChange={(e) => change(region, e.target.value)} className={field}>
            <option value="all">All topics</option>
            {newsTopics.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </label>
      </div>

      <h2 className="sr-only">Latest stories</h2>
      <p className="sr-only" aria-live="polite">{filtered.length} stories</p>

      {visible.length === 0 ? (
        <div className="py-16">
          <p className="text-[1.375rem] font-semibold tracking-[-0.02em]">No stories match</p>
          <p className="mt-2 text-ink-body">Try another region or topic.</p>
          <button type="button" onClick={() => change("all", "all")} className={buttonStyles({ variant: "text", className: "mt-3" })}>Show everything</button>
        </div>
      ) : (
        <ol>
          {visible.map((item, i) => (
            <li key={item.id} className="border-b border-brand-line">
              <article className="grid gap-x-16 gap-y-3 py-8 lg:grid-cols-12">
                <div className="text-[0.9375rem] leading-relaxed text-ink-muted lg:col-span-3">
                  <p><time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time></p>
                  <p className="font-semibold text-ink">{item.source}</p>
                  <p>{newsRegionLabel(item.region)}</p>
                </div>
                <div className="lg:col-span-9">
                  <h3 className={cn("font-semibold tracking-[-0.02em]", i === 0 ? "text-title" : "text-[1.5rem] leading-tight")}>
                    <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand hover:underline">
                      {item.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </h3>
                  <p className="mt-3 max-w-[70ch] text-ink-body">{item.summary}</p>
                  <p className="mt-3 text-[0.9375rem] text-ink-muted">{item.topics.map(newsTopicLabel).join(", ")}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      )}

      {filtered.length > count && (
        <button type="button" onClick={() => setCount((c) => c + PAGE_SIZE)} className={buttonStyles({ variant: "secondary", className: "mt-9" })}>
          Show more stories
        </button>
      )}
    </div>
  );
}
