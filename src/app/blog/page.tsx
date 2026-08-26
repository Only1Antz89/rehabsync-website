import NewsFeed from "../components/NewsFeed";
import { createPageMetadata } from "../../lib/seo";
import { MarketingPage, PageHero, SharedCTA } from "../components/MarketingShell";

export const metadata = createPageMetadata({
  title: "UK Physiotherapy & Digital Health Resources",
  description: "Follow current UK physiotherapy, neurological rehabilitation, MSK, sports rehabilitation and digital-health news with RehabSync.",
  path: "/blog",
});

export default function BlogPage() {
  return <MarketingPage><PageHero eyebrow="Resources" title="Physiotherapy news, current and clearly organised." description="Explore UK physiotherapy, neurological rehabilitation, MSK, sports and digital-health headlines from today through the last seven days—or open the 30-day archive." /><section className="page-section news-section"><NewsFeed /></section><SharedCTA title="Turn current thinking into a working clinic demo." /></MarketingPage>;
}
