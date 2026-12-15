import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SITE } from "@/src/content/site";
import { Header } from "@/src/components/layout/Header";
import { Footer } from "@/src/components/layout/Footer";
import { SmoothScrollProvider } from "@/src/components/layout/SmoothScrollProvider";
import { ScrollProgressBar } from "@/src/components/ui/ScrollProgressBar";
import { FloatingInstagramCTA } from "@/src/components/ui/FloatingInstagramCTA";
import { JsonLd } from "@/src/components/seo/JsonLd";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: `${SITE.name} — ${SITE.subtitle}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Perception is a Dubai based reputation management and strategic communications agency helping individuals and organisations protect their reputation and own their narrative.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Reputation Management & Strategic Communications by CreatorsBlueprint. Dubai, Middle East, and Global Reach.",
    url: SITE.domain,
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
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "Dubai based reputation management and strategic communications agency by CreatorsBlueprint.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.domain,
    email: SITE.email,
    logo: `${SITE.domain}/logos/perception-emblem-light.png`,
    image: `${SITE.domain}/og-image.png`,
    description:
      "Dubai based reputation management and strategic communications agency designed for individuals and organisations whose reputations carry significant value.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    areaServed: ["AE", "Middle East", "Global"],
    parentOrganization: {
      "@type": "Organization",
      name: SITE.parentBrand,
    },
  };

  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-midnight text-platinum">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ice focus:text-midnight focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.12em]"
        >
          Skip to content
        </a>
        <div aria-hidden="true" className="grain-overlay" />
        <ScrollProgressBar />
        <JsonLd data={organizationJsonLd} />
        <SmoothScrollProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingInstagramCTA />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
