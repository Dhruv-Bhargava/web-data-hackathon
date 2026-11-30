"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "../../ui/button";
import { ProfileSourceLink } from "./source-link";
import "./news.css";

type Item = {
  url: string; title: string; publisher: string; date: string; thumbnail?: string; category?: string;
  sentiment?: string; summary?: string; impact?: string; evidence?: string; excerpt?: string;
};
export type IntelligenceNews = {
  items: Item[]; archive: Item[]; updated_at: string | null; status: string; configured: boolean; error?: string;
};
const groups: Record<string, string> = {
  funding: "Funding", acquisition: "Acquisitions", partnership: "Partnerships", expansion: "Expansion",
  leadership: "Leadership", launch: "Product launches", market: "Market developments",
};

export function RefreshIntelligence({ id, csrf, onUpdate }: {
  id: string; csrf?: string; onUpdate?: (state: IntelligenceNews) => void;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  if (!csrf) return <Button asChild variant="secondary" size="compact"><Link
    href={`/login?next=${encodeURIComponent(`/entities/${id}?tab=news`)}`}>Sign in to refresh intelligence</Link></Button>;
  async function refresh() {
    if (!csrf || pending) return;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/account-api/refresh-intelligence", { method: "POST",
        body: new URLSearchParams({ entity_id: id, csrf }) });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data) setMessage(data?.detail ?? "Could not refresh intelligence.");
      else {
        if (onUpdate) onUpdate(data);
        else router.refresh();
        setMessage(data.status === "queued" || data.status === "running" ? "Intelligence refresh queued."
          : "Showing the latest available intelligence.");
      }
    } catch {
      setMessage("Could not reach intelligence services.");
    } finally {
      setPending(false);
    }
  }
  return <div><Button variant="secondary" size="compact" type="button" onClick={refresh} disabled={pending}>
    {pending ? "Requesting…" : "Refresh Intelligence"}
  </Button>{message && <p role="status">{message}</p>}</div>;
}

export function NewsFeed({ initial, id, csrf }: { initial: IntelligenceNews | null; id: string; csrf?: string }) {
  const [news, setNews] = useState(initial);
  const [filter, setFilter] = useState("");
  const pending = news?.status === "queued" || news?.status === "running";

  useEffect(() => {
    if (!pending) return;
    const controller = new AbortController();
    let timeout: number;
    async function poll() {
      try {
        const response = await fetch(`/account-api/intelligence-status?${new URLSearchParams({ id })}`,
          { signal: controller.signal, cache: "no-store" });
        if (response.ok) {
          const state: IntelligenceNews = await response.json();
          if (!controller.signal.aborted) setNews(state);
        }
      } catch {
        // Retain cached reporting during a brief connection failure.
      }
      if (!controller.signal.aborted) timeout = window.setTimeout(poll, 8000);
    }
    timeout = window.setTimeout(poll, 2500);
    return () => { controller.abort(); window.clearTimeout(timeout); };
  }, [pending, id]);

  const stories = news?.items.filter(item => !filter || (item.category ?? "market") === filter) ?? [];
  return <section className="profile-panel news-intelligence" aria-labelledby="company-news">
    <div className="news-heading">
      <div><h2 id="company-news">Latest news</h2>
        {news?.updated_at && <p>Last checked <time dateTime={news.updated_at}>{news.updated_at.slice(0, 10)}</time></p>}
      </div>
      {news?.configured && <RefreshIntelligence id={id} csrf={csrf} onUpdate={setNews} />}
    </div>
    {pending && <p role="status">Checking public news sources. Saved articles remain available.</p>}
    {news?.error && <p role="status">{news.error}</p>}
    {news && !news.configured && <p>Live news requires the backend Scrapingdog key.</p>}
    {!news && <p>News is temporarily unavailable.</p>}
    {!!news?.items.length && <label className="news-filter">Filter news <select value={filter} onChange={event => setFilter(event.target.value)}>
      <option value="">All categories</option>{Object.entries(groups).map(([key, label]) => <option value={key} key={key}>{label}</option>)}
    </select></label>}
    {stories.length > 0 ? <ul className="news-stories">
      {stories.map(item => <li key={item.url}>
        {item.thumbnail && <img src={item.thumbnail} width={144} height={90} alt="" loading="lazy" referrerPolicy="no-referrer"
          onError={event => { event.currentTarget.hidden = true; }} />}
        <article>
          <p className="news-meta">{groups[item.category ?? "market"]} · {item.publisher}
            {item.date && <> · <time dateTime={item.date}>{item.date.slice(0, 10)}</time></>}</p>
          <h3><ProfileSourceLink href={item.url}>{item.title}</ProfileSourceLink></h3>
          {(item.summary || item.excerpt) && <p>{item.summary || item.excerpt}</p>}
          {item.sentiment && <p className="news-meta">AI sentiment · {item.sentiment}</p>}
          {item.impact && <p><strong>Potential impact</strong> {item.impact}</p>}
          {item.evidence && <details><summary>Analysis evidence</summary><blockquote>{item.evidence}</blockquote></details>}
        </article>
      </li>)}
    </ul> : news && !pending && !news.error && <p>{filter ? "No stories match this category." : news.updated_at
      ? "No matching coverage was found." : "No live coverage has been collected yet."}</p>}
    {!!news?.archive.length && <section aria-labelledby="archive-news-heading">
      <h3 id="archive-news-heading">Source-checked announcement archive</h3>
      <ul className="analytics-data">{news.archive.map((item, index) => <li key={item.url + index}>
        <time dateTime={item.date}>{item.date}</time> · <ProfileSourceLink href={item.url}>{item.title}</ProfileSourceLink>
        <span className="news-meta"> · {item.publisher}</span>
      </li>)}</ul>
    </section>}
  </section>;
}
