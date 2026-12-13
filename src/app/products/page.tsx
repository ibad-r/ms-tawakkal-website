import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ProductsCatalogueClient from "@/components/ProductsCatalogueClient";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata: Metadata = {
  title: "Concrete Products Catalogue | Blocks, Kerbstones, Tuff Tiles & Pavers",
  description:
    "Browse all 9 concrete products manufactured and supplied by MS TAWAKKAL: Hollow & Solid Concrete Blocks, Concrete Bricks, Kerbstones, Tuff Tiles, Pavers, Terrazzo Tiles, Chips Tiles, and Concrete Water Channels.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title:
      "Concrete Products Catalogue | MS TAWAKKAL — Islamabad & Taxila",
    description:
      "Browse all 9 concrete products manufactured and supplied by MS TAWAKKAL in Islamabad, Taxila, Wah Cantt, and Rawalpindi.",
    url: "/products",
    siteName: "MS TAWAKKAL",
  },
};

export default function ProductsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-brand-navy bg-blueprint-grid text-white py-14 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-slate-300 mb-5"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-white font-semibold">Products</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[3px] w-8 bg-brand-red rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                Product Catalogue
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Precast Concrete Products
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Every product listed below is manufactured and supplied by MS
              TAWAKKAL for residential, commercial, and civil infrastructure
              projects across Islamabad, Faisal Hills, Taxila, Wah Cantt, and
              Rawalpindi.
            </p>
          </div>
        </div>
      </section>

      {/* Catalogue Grid */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Suspense
            fallback={
              <div className="text-sm text-slate-body">
                Loading concrete product catalogue...
              </div>
            }
          >
            <ProductsCatalogueClient />
          </Suspense>
        </div>
      </section>

      {/* How Ordering Works */}
      <section className="py-14 sm:py-18 bg-concrete-50 border-t border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red mb-2">
              Straightforward Supply Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
              How to Order from MS TAWAKKAL
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Share Product & Quantity",
                desc: "Select the concrete products you need and share approximate quantities and your delivery site via our quotation form or WhatsApp.",
              },
              {
                step: "02",
                title: "Confirm Sizes & Quotation",
                desc: "Our sales desk confirms available dimensions, finishes, stock availability, and transparent project pricing.",
              },
              {
                step: "03",
                title: "Factory Loading & Delivery",
                desc: "Orders are coordinated directly from our GT Road, Margalla, Taxila manufacturing plant to your site in Islamabad, Taxila, Wah Cantt, or Rawalpindi.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-xl border border-concrete-200 p-6 shadow-xs"
              >
                <span className="font-mono text-sm font-bold text-brand-red">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-lg font-bold text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-body leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
