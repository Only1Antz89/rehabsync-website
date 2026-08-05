"use client";

import { useEffect, useRef, useState } from "react";

type FeedItem = {
  title: string;
  link: string;
  source: string;
  published: string;
  description: string;
};

const topics = [
  ["physiotherapy", "All physiotherapy"],
  ["nhs", "UK & NHS"],
  ["sports", "Sports rehabilitation"],
  ["msk", "MSK"],
  ["neuro", "Neurological physiotherapy"],
  ["digital", "Digital health"],
];

export default function NewsFeed() {
  const [topic, setTopic] = useState("physiotherapy");
  const [items, setItems] = useState<FeedItem[]>([]);
  const [view, setView] = useState<"recent" | "archive">("recent");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestNumber = useRef(0);

  const load = async (selected: string, selectedView: "recent" | "archive", force = false) => {
    const currentRequest = ++requestNumber.current;
    setLoading(true);
    setItems([]);
    setError("");
    try {
      const refresh = force ? `&refresh=${Date.now()}` : "";
      const response = await fetch(`/api/rss?topic=${encodeURIComponent(selected)}&view=${selectedView}${refresh}`, { cache: "no-store" });
      if (!response.ok) throw new Error("Feed unavailable");
      const data = await response.json() as { items: FeedItem[] };
      if (currentRequest === requestNumber.current) setItems(data.items);
    } catch {
      if (currentRequest === requestNumber.current) setError("The live feed could not be refreshed. Try again in a moment.");
    } finally {
      if (currentRequest === requestNumber.current) setLoading(false);
    }
  };

  useEffect(() => {
    void load(topic, view);
    // The topic and date range are the only inputs that should trigger a feed request.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic, view]);

  return (
    <section className="news-feed" aria-live="polite">
      <div className="news-toolbar">
        <div className="news-topics" aria-label="Filter physiotherapy news">
          {topics.map(([value, label]) => (
            <button aria-pressed={topic === value} className={topic === value ? "active" : ""} key={value} onClick={() => { setLoading(true); setItems([]); setError(""); setTopic(value); }} type="button">{label}</button>
          ))}
        </div>
        <button className="news-refresh" disabled={loading} onClick={() => void load(topic, view, true)} type="button">{loading ? "Refreshing…" : "↻ Refresh feed"}</button>
      </div>

      <div className="news-range-bar"><div><span className="live-dot" /><strong>{view === "recent" ? "Current news" : "News archive"}</strong><small>{view === "recent" ? "Published today through the last 7 days" : "Published 8–30 days ago"}</small></div><button className={view === "archive" ? "active" : ""} type="button" onClick={() => { setLoading(true); setItems([]); setError(""); setView(view === "recent" ? "archive" : "recent"); }}>{view === "recent" ? "View 30-day archive →" : "← Back to current news"}</button></div>

      {error ? <div className="feed-error"><span>!</span><p>{error}</p></div> : null}

      <div className="news-grid">
        {loading && items.length === 0
          ? Array.from({ length: 6 }).map((_, index) => <div className="news-skeleton" key={index}><i /><i /><i /></div>)
          : items.length === 0 ? <div className="news-empty"><span>◎</span><h2>No headlines in this date range.</h2><p>Try another physiotherapy topic or refresh the feed.</p></div> : items.map((item, index) => (
            <article className={index === 0 ? "lead-story" : ""} key={`${item.link}-${index}`}>
              <div className={`news-art news-art-${(index % 6) + 1}`}>
                <span>{item.source}</span>
                <b>{view === "archive" ? "Archive" : index === 0 ? "Latest" : "This week"}</b>
              </div>
              <div className="news-copy">
                <small>{new Date(item.published).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</small>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <a href={item.link} rel="noreferrer" target="_blank">Read original article ↗</a>
              </div>
            </article>
          ))}
      </div>
      <p className="feed-source-note">Headlines are retrieved from a live Google News RSS search and link to the original publishers. RehabSync does not control or endorse third-party content.</p>
    </section>
  );
}
