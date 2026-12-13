import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  MapPin,
  Factory,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Layers,
  Users,
  ShieldCheck,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import { PRODUCTS } from "@/data/products";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata: Metadata = {
  title: "About Us | Concrete Products Manufacturer in Islamabad & Taxila",
  description:
    "Learn about MS TAWAKKAL, a concrete products manufacturer and supplier operating from Faisal Hills, Islamabad and GT Road, Margalla, Taxila.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About MS TAWAKKAL | Concrete Products Manufacturer in Islamabad",
    description:
      "Learn about MS TAWAKKAL, a concrete products manufacturer and supplier operating from Faisal Hills, Islamabad and GT Road, Margalla, Taxila.",
    url: "/about",
    siteName: "MS TAWAKKAL",
  },
};

export default function AboutPage() {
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
            <span className="text-white font-semibold">About Us</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[3px] w-8 bg-brand-red rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                Company Profile
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              About MS TAWAKKAL
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              A dedicated manufacturer and supplier of precast concrete
              construction products serving residential, commercial, and civil
              infrastructure sites across Islamabad, Taxila, Wah Cantt, and
              Rawalpindi.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 bg-brand-red rounded-full" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                  Who We Are
                </span>
              </div>
              <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
                Building Strength. Delivering Quality.
              </h2>
              <p className="text-slate-body leading-relaxed">
                <strong>MS TAWAKKAL</strong> operates in the concrete products
                manufacturing and supply sector in Pakistan. We focus on
                producing dependable precast masonry, roadwork, drainage, and
                paving units that contractors, developers, and individual
                builders rely on every day.
              </p>
              <p className="text-slate-body leading-relaxed">
                Rather than spreading across unrelated construction trades, our
                operations are focused strictly on nine core concrete product
                lines—allowing us to maintain consistent stock readiness and
                straightforward order coordination from our Taxila plant to
                project sites in Islamabad, Faisal Hills, Wah Cantt, and
                Rawalpindi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="bg-concrete-50 rounded-xl border border-concrete-200 p-4">
                  <Layers className="w-5 h-5 text-brand-red mb-2" />
                  <h3 className="text-sm font-bold text-brand-navy">
                    Focused Product Range
                  </h3>
                  <p className="mt-1 text-xs text-slate-body leading-relaxed">
                    Nine specialized concrete product lines covering masonry,
                    roads, drainage, and flooring.
                  </p>
                </div>
                <div className="bg-concrete-50 rounded-xl border border-concrete-200 p-4">
                  <Users className="w-5 h-5 text-brand-green mb-2" />
                  <h3 className="text-sm font-bold text-brand-navy">
                    Direct Customer Support
                  </h3>
                  <p className="mt-1 text-xs text-slate-body leading-relaxed">
                    Accessible Islamabad office and direct phone/WhatsApp desk
                    for fast quotations and order follow-up.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-concrete-200 shadow-sm">
                <Image
                  src="/images/products/concrete-kerbstones-factory.jpg"
                  alt="MS TAWAKKAL manufacturing stockyard"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-concrete-200 shadow-sm mt-6">
                <Image
                  src="/images/products/concrete-water-channels-production.jpg"
                  alt="Precast concrete water channels curing at MS TAWAKKAL factory"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Manufacture */}
      <section className="py-16 bg-concrete-50 border-y border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red mb-2">
              Confirmed Product Lines
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
              What MS TAWAKKAL Manufactures &amp; Supplies
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group bg-white rounded-xl border border-concrete-200 p-5 hover:border-brand-red/50 hover:shadow-sm transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-brand-navy group-hover:text-brand-red transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-body">{product.category}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-red shrink-0 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Two Dedicated Locations */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green mb-2">
              Our Locations
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Office &amp; Manufacturing Facility
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-body">
              Our customer-facing office in Islamabad and our concrete
              manufacturing plant in Taxila operate from two dedicated
              locations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Islamabad Office */}
            <div className="bg-concrete-50 rounded-2xl border border-concrete-200 p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red bg-red-50 px-3 py-1 rounded-full">
                <MapPin className="w-3.5 h-3.5" />
                Customer-Facing Office
              </div>
              <h3 className="text-xl font-bold text-brand-navy">
                {BUSINESS.office.label}
              </h3>
              <p className="text-sm text-charcoal leading-relaxed">
                {BUSINESS.office.fullAddress}
              </p>
              <p className="text-xs text-slate-body">
                Visit our Islamabad office for project consultations, quotation
                discussions, and order coordination.
              </p>
              <a
                href={BUSINESS.office.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-red transition-colors"
              >
                View Office on Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Taxila Factory */}
            <div className="bg-concrete-50 rounded-2xl border border-concrete-200 p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green bg-emerald-50 px-3 py-1 rounded-full">
                <Factory className="w-3.5 h-3.5" />
                Manufacturing Location
              </div>
              <h3 className="text-xl font-bold text-brand-navy">
                {BUSINESS.factory.name}
              </h3>
              <p className="text-sm text-charcoal leading-relaxed">
                {BUSINESS.factory.fullAddress}
              </p>
              <p className="text-xs text-slate-body">
                Production, curing, stockyard storage, and direct vehicle
                loading take place at our GT Road, Margalla, Taxila facility.
              </p>
              <a
                href={BUSINESS.factory.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy hover:text-brand-green transition-colors"
              >
                View Factory on Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Service Areas */}
          <div className="mt-8 bg-brand-navy text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base font-bold">
                  Primary Serviceable Markets
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {BUSINESS.serviceAreas.join(" · ")}
                </p>
              </div>
            </div>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-3 rounded-lg shrink-0 transition-colors"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
