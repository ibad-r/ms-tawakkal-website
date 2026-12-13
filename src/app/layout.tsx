import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { BUSINESS } from "@/data/business";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["500", "700"],
  display: "swap",
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const siteUrl = BUSINESS.siteUrl.replace(/\/$/, "");
const verifiedSameAs = BUSINESS.socialProfiles.filter((url) =>
  /^https?:\/\//i.test(url.trim())
);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "MS TAWAKKAL | Concrete Products Manufacturer & Supplier in Islamabad",
    template: "%s | MS TAWAKKAL",
  },
  description:
    "MS TAWAKKAL is a concrete products manufacturer and supplier in Islamabad, Pakistan. We supply hollow and solid concrete blocks, concrete bricks, kerbstones, tuff tiles, concrete pavers, terrazzo tiles, chips tiles, and concrete water channels.",
  keywords: [
    "MS TAWAKKAL",
    "Concrete Products Manufacturer Islamabad",
    "Concrete Blocks Supplier Islamabad",
    "Hollow Concrete Blocks Islamabad",
    "Solid Concrete Blocks Supplier",
    "Concrete Block Manufacturer Pakistan",
    "Kerbstone Supplier Islamabad",
    "Concrete Tuff Tiles Islamabad",
    "Concrete Pavers Supplier",
    "Terrazzo Tiles Supplier",
    "Chips Tiles Islamabad",
    "Concrete Water Channels",
    "Precast Concrete Products Islamabad",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: siteUrl,
    siteName: BUSINESS.name,
    title:
      "MS TAWAKKAL | Concrete Products Manufacturer & Supplier in Islamabad",
    description: BUSINESS.shortDescription,
    images: [
      {
        url: BUSINESS.logos.light,
        width: 1200,
        height: 630,
        alt: "MS TAWAKKAL — Concrete Products Manufacturer & Supplier in Islamabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "MS TAWAKKAL | Concrete Products Manufacturer & Supplier in Islamabad",
    description: BUSINESS.shortDescription,
    images: [BUSINESS.logos.light],
  },
  icons: {
    icon: BUSINESS.logos.square,
    apple: BUSINESS.logos.square,
  },
  ...(gscVerification
    ? {
        verification: {
          google: gscVerification,
        },
      }
    : {}),
};

const structuredDataGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: BUSINESS.name,
      url: siteUrl,
      description: BUSINESS.shortDescription,
      inLanguage: "en-PK",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: BUSINESS.name,
      legalName: BUSINESS.legalName,
      url: siteUrl,
      description: BUSINESS.shortDescription,
      telephone: BUSINESS.phoneInternational,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}${BUSINESS.logos.square}`,
      },
      image: `${siteUrl}${BUSINESS.logos.light}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${BUSINESS.office.addressLine1}, ${BUSINESS.office.addressLine2}`,
        addressLocality: BUSINESS.office.city,
        addressRegion: BUSINESS.office.region,
        addressCountry: "PK",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: BUSINESS.phoneInternational,
          contactType: "sales",
          areaServed: "PK",
          availableLanguage: ["en", "ur"],
        },
      ],
      ...(verifiedSameAs.length > 0 ? { sameAs: verifiedSameAs } : {}),
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#localbusiness`,
      name: BUSINESS.name,
      description: BUSINESS.shortDescription,
      url: siteUrl,
      telephone: BUSINESS.phoneInternational,
      image: `${siteUrl}${BUSINESS.logos.light}`,
      logo: `${siteUrl}${BUSINESS.logos.square}`,
      parentOrganization: {
        "@id": `${siteUrl}/#organization`,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: `${BUSINESS.office.addressLine1}, ${BUSINESS.office.addressLine2}`,
        addressLocality: BUSINESS.office.city,
        addressRegion: BUSINESS.office.region,
        addressCountry: "PK",
      },
      department: {
        "@type": "LocalBusiness",
        name: BUSINESS.factory.name,
        telephone: BUSINESS.phoneInternational,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Market Ratta Sha, GT Road, Margalla",
          addressLocality: BUSINESS.factory.city,
          addressRegion: BUSINESS.factory.region,
          addressCountry: "PK",
        },
      },
      areaServed: [
        { "@type": "City", name: "Islamabad" },
        { "@type": "Place", name: "Faisal Hills" },
        { "@type": "City", name: "Taxila" },
        { "@type": "City", name: "Wah Cantt" },
        { "@type": "City", name: "Rawalpindi" },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${mono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-charcoal antialiased">
        {/* Google Analytics 4 — activates automatically when NEXT_PUBLIC_GA_MEASUREMENT_ID is set */}
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}');
              `}
            </Script>
          </>
        )}

        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
