import { newsSnapshot } from "./snapshot";

const topicQueries: Record<string, string> = {
  physiotherapy: "physiotherapy",
  nhs: "NHS physiotherapy",
  sports: "sports physiotherapy",
  msk: "musculoskeletal physiotherapy OR MSK",
  neuro: "neurological physiotherapy OR neurorehabilitation",
  digital: "digital physiotherapy OR rehabilitation technology",
};

type FeedItem = {
  title: string;
  link: string;
  source: string;
  published: string;
  description: string;
};

function decode(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function tag(block: string, name: string) {
  const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`, "i"));
  return match ? decode(match[1]) : "";
}

function splitSource(rawTitle: string, explicitSource = "") {
  if (explicitSource) {
    const escaped = explicitSource.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return { title: rawTitle.replace(new RegExp(`\\s+-\\s+${escaped}$`), "").trim(), source: explicitSource };
  }
  const separator = rawTitle.lastIndexOf(" - ");
  if (separator > 0) return { title: rawTitle.slice(0, separator).trim(), source: rawTitle.slice(separator + 3).trim() };
  return { title: rawTitle, source: "Physiotherapy news" };
}

function cleanDescription(rawDescription: string, title: string, source: string) {
  const clean = decode(rawDescription);
  const duplicate = !clean || clean.toLowerCase().includes(title.toLowerCase());
  if (duplicate) return `Open the original coverage from ${source}.`;
  return clean.length > 190 ? `${clean.slice(0, 187)}…` : clean;
}

function parseRss(xml: string): FeedItem[] {
  const blocks = xml.match(/<item>[\s\S]*?<\/item>/gi) ?? [];
  return blocks.map((block) => {
    const rawTitle = tag(block, "title");
    const { title, source } = splitSource(rawTitle, tag(block, "source"));
    return {
      title,
      link: tag(block, "link"),
      source,
      published: tag(block, "pubDate"),
      description: cleanDescription(tag(block, "description"), title, source),
    };
  });
}

function parseRss2Json(data: unknown): FeedItem[] {
  if (!data || typeof data !== "object" || !("items" in data) || !Array.isArray(data.items)) return [];
  return data.items.map((value: unknown) => {
    const item = value && typeof value === "object" ? value as Record<string, unknown> : {};
    const rawTitle = String(item.title ?? "");
    const { title, source } = splitSource(rawTitle);
    return {
      title,
      link: String(item.link ?? ""),
      source,
      published: String(item.pubDate ?? ""),
      description: cleanDescription(String(item.description ?? ""), title, source),
    };
  });
}

function dateOnly(date: Date) {
  return date.toISOString().slice(0, 10);
}

function buildSearchQuery(query: string, view: "recent" | "archive", now: Date) {
  const day = 86_400_000;
  const start = new Date(now.getTime() - (view === "recent" ? 8 : 31) * day);
  if (view === "recent") return `(${query}) after:${dateOnly(start)}`;
  const end = new Date(now.getTime() - 7 * day);
  return `(${query}) after:${dateOnly(start)} before:${dateOnly(end)}`;
}

function filterAndSort(items: FeedItem[], view: "recent" | "archive", now: Date) {
  const day = 86_400_000;
  const unique = new Map<string, FeedItem>();
  for (const item of items) {
    const published = new Date(item.published).getTime();
    if (!item.title || !item.link || Number.isNaN(published)) continue;
    const age = now.getTime() - published;
    const inRange = view === "recent"
      ? age >= -6 * 60 * 60 * 1000 && age <= 7 * day
      : age > 7 * day && age <= 31 * day;
    if (inRange && !unique.has(item.title.toLowerCase())) unique.set(item.title.toLowerCase(), item);
  }
  return [...unique.values()].sort((a, b) => new Date(b.published).getTime() - new Date(a.published).getTime()).slice(0, 12);
}

async function fetchNews(feedUrl: string) {
  let directItems: FeedItem[] = [];
  try {
    const response = await fetch(feedUrl, {
      headers: { Accept: "application/rss+xml, application/xml;q=0.9, text/xml;q=0.8" },
      signal: AbortSignal.timeout(8_000),
    });
    if (response.ok) directItems = parseRss(await response.text());
  } catch {
    // Some serverless networks cannot reach Google News directly; use the independent converter below.
  }
  if (directItems.length > 0) return { items: directItems, provider: "Google News RSS" };

  const converterUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;
  const response = await fetch(converterUrl, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`RSS converter request failed: ${response.status}`);
  const items = parseRss2Json(await response.json());
  if (items.length === 0) throw new Error("RSS providers returned no readable items");
  return { items, provider: "Google News RSS via RSS2JSON" };
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const requestedTopic = url.searchParams.get("topic") ?? "physiotherapy";
  const topic = (requestedTopic in topicQueries ? requestedTopic : "physiotherapy") as keyof typeof newsSnapshot;
  const view = url.searchParams.get("view") === "archive" ? "archive" : "recent";
  const now = new Date();
  const searchQuery = buildSearchQuery(topicQueries[topic], view, now);
  const feedUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(searchQuery)}&hl=en-GB&gl=GB&ceid=GB:en`;

  try {
    const result = await fetchNews(feedUrl);
    const items = filterAndSort(result.items, view, now);
    if (items.length === 0) throw new Error("No live items in the selected date range");
    return Response.json({ topic, view, items, provider: result.provider, refreshedAt: now.toISOString() }, {
      headers: { "Cache-Control": "public, max-age=60, s-maxage=600, stale-while-revalidate=600" },
    });
  } catch {
    const items = newsSnapshot[topic][view].map((item) => ({ ...item }));
    return Response.json({
      topic,
      view,
      items,
      provider: "Cached RSS snapshot",
      refreshedAt: now.toISOString(),
    }, {
      headers: { "Cache-Control": "public, max-age=60, s-maxage=600, stale-while-revalidate=600" },
    });
  }
}
