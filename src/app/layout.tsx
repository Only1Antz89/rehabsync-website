import type { Metadata } from "next";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "./marketing.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const rawHost = requestHeaders.get("host") ?? "rehabsync-platform.momentum-7084.chatgpt.site";
  const host = /^[a-z0-9.-]+(?::\d+)?$/i.test(rawHost) ? rawHost : "rehabsync-platform.momentum-7084.chatgpt.site";
  const protocol = host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https";
  const base = new URL(`${protocol}://${host}`);
  const title = "RehabSync — Better care starts with a clearer picture";
  const description = "A calm, connected workspace for physiotherapy practice management, clinical notes and patient progress.";
  return {
    metadataBase: base,
    title: { default: title, template: "%s | RehabSync" },
    description,
    icons: {
      icon: [
        { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon.png", sizes: "512x512", type: "image/png" },
      ],
      shortcut: { url: "/favicon-32.png", type: "image/png" },
      apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    },
    openGraph: { title, description, type: "website", images: [{ url: new URL("/og.png", base), width: 1200, height: 630, alt: "RehabSync physiotherapy practice management" }] },
    twitter: { card: "summary_large_image", title, description, images: [new URL("/og.png", base)] },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}<Analytics /><SpeedInsights /></body>
    </html>
  );
}
