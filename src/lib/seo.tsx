import type { Metadata } from "next";

export const SITE_NAME = "RehabSync";
export const SITE_URL = "https://www.therehabsync.com";
export const APP_URL = (
  process.env.NEXT_PUBLIC_REHABSYNC_APP_URL || "https://rehabsync.app"
).replace(/\/+$/, "");

export const DEFAULT_TITLE =
  "Physiotherapy Practice Management Software | RehabSync";
export const DEFAULT_DESCRIPTION =
  "RehabSync is physiotherapy practice management software for UK clinics, connecting scheduling, clinical notes, rehabilitation plans, patient engagement and billing in one workspace.";

export function absoluteUrl(path = "/"): string {
  const normalizedPath = path === "/" ? "" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  return `${SITE_URL}${normalizedPath}`;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: true, noarchive: true }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [
        {
          url: absoluteUrl("/og.png"),
          width: 1200,
          height: 630,
          alt: "RehabSync physiotherapy practice management software",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/og.png")],
    },
  };
}

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "RehabSync Ltd",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: absoluteUrl("/rehabsync-logo-transparent.png"),
      },
      description:
        "RehabSync provides practice management and patient engagement software for physiotherapy teams in the UK.",
      areaServed: {
        "@type": "Country",
        name: "United Kingdom",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en-GB",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: SITE_NAME,
      url: SITE_URL,
      sameAs: [APP_URL],
      description: DEFAULT_DESCRIPTION,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      provider: { "@id": `${SITE_URL}/#organization` },
      audience: {
        "@type": "Audience",
        audienceType:
          "Physiotherapists, rehabilitation clinics and multi-location physiotherapy providers",
      },
      featureList: [
        "Appointment scheduling",
        "Clinical notes and patient records",
        "Rehabilitation plans",
        "Patient check-ins and engagement",
        "Clinic billing and operational oversight",
      ],
      offers: [
        {
          "@type": "Offer",
          name: "Starter",
          price: "29",
          priceCurrency: "GBP",
          url: absoluteUrl("/pricing"),
          category: "Monthly subscription per consultant",
        },
        {
          "@type": "Offer",
          name: "Clinic",
          price: "79",
          priceCurrency: "GBP",
          url: absoluteUrl("/pricing"),
          category: "Monthly subscription per consultant",
        },
        {
          "@type": "Offer",
          name: "Growth",
          price: "149",
          priceCurrency: "GBP",
          url: absoluteUrl("/pricing"),
          category: "Monthly subscription per consultant",
        },
      ],
    },
  ],
};

export function breadcrumbStructuredData(
  name: string,
  path: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: absoluteUrl(path),
      },
    ],
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
