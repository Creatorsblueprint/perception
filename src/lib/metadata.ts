import type { Metadata } from "next";
import { SITE } from "@/src/content/site";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = `${SITE.domain}${canonical}`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description,
      url: fullUrl,
      siteName: SITE.name,
      locale: "en_GB",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${SITE.name} — ${SITE.tagline} ${SITE.subtitle} in Dubai. Request a private consultation at perception.ae.`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.name}`,
      description,
      images: ["/og-image.png"],
    },
  };
}
