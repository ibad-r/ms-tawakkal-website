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

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default:
      "MS TAWAKKAL | Concrete Blocks, Kerbstones, Tuff Tiles & Pavers Supplier in Islamabad & Taxila",
    template: "%s | MS TAWAKKAL",
  },
  description:
    "MS TAWAKKAL is a concrete products manufacturer and supplier serving Islamabad, Faisal Hills, Taxila, Wah Cantt, and Rawalpindi. Hollow & solid concrete blocks, bricks, kerbstones, tuff tiles, pavers, terrazzo, chips tiles, and water channels.",
  keywords: [
    "Concrete Blocks Supplier Islamabad",
    "Hollow Concrete Blocks Islamabad",
    "Solid Concrete Blocks Supplier",
    "Concrete Block Manufacturer Pakistan",
    "Kerbstone Supplier Islamabad",
    "Concrete Tuff Tiles Islamabad",
    "Concrete Pavers Supplier",
    "Terrazzo Tiles Supplier",
    "Concrete Water Channels",
    "Precast Concrete Products Islamabad",
    "MS TAWAKKAL",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: BUSINESS.siteUrl,
    siteName: BUSINESS.name,
    title: "MS TAWAKKAL — Building Strength. Delivering Quality.",
    description: BUSINESS.shortDescription,
    images: [
      {
        url: BUSINESS.logos.light,
        width: 1200,
        height: 630,
        alt: "MS TAWAKKAL — Concrete Products Manufacturer & Supplier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MS TAWAKKAL — Concrete Products Manufacturer & Supplier",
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

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS.name,
  description: BUSINESS.shortDescription,
  url: BUSINESS.siteUrl,
  telephone: BUSINESS.phoneInternational,
  image: `${BUSINESS.siteUrl}${BUSINESS.logos.light}`,
  logo: `${BUSINESS.siteUrl}${BUSINESS.logos.square}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${BUSINESS.office.addressLine1}, ${BUSINESS.office.addressLine2}`,
    addressLocality: BUSINESS.office.city,
    addressRegion: BUSINESS.office.region,
    addressCountry: "PK",
  },
  department: {
    "@type": "ManufacturingPlant",
    name: BUSINESS.factory.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Market Ratta Sha, GT Road, Margalla",
      addressLocality: BUSINESS.factory.city,
      addressRegion: BUSINESS.factory.region,
      addressCountry: "PK",
    },
  },
  areaServed: [
    "Islamabad",
    "Faisal Hills",
    "Taxila",
    "Wah Cantt",
    "Rawalpindi",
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
            __html: JSON.stringify(localBusinessJsonLd),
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
