import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MessageCircle,
  Factory,
  MapPin,
  Layers,
  Truck,
  CheckCircle2,
  Building2,
  Phone,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { FAQS } from "@/data/faqs";
import ProductCard from "@/components/ProductCard";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTASection from "@/components/FinalCTASection";

const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "Direct Factory Manufacturing",
    description:
      "Every block, kerbstone, paver, tile, and water channel is produced at our dedicated plant on GT Road, Margalla, Taxila and supplied directly to your site.",
    icon: Factory,
  },
  {
    number: "02",
    title: "Nine Specialized Product Lines",
    description:
      "Source structural masonry blocks, roadwork kerbstones, surface drainage channels, and architectural paving tiles from a single dependable supplier.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Islamabad Office & Taxila Plant",
    description:
      "Meet our team at our Faisal Hills, Islamabad office for project consultations or inspect ready stock directly at our Margalla, Taxila factory yard.",
    icon: Building2,
  },
  {
    number: "04",
    title: "Focused Regional Delivery",
    description:
      "Dedicated supply coordination for residential, commercial, and housing society sites across Islamabad, Faisal Hills, Taxila, Wah Cantt, and Rawalpindi.",
    icon: Truck,
  },
];

const PROJECT_HIGHLIGHTS = [
  {
    src: "/images/products/concrete-water-channels-roadside.jpg",
    alt: "Roadside concrete water channels and kerbstones installed along a boulevard",
    title: "Roadside Kerbstones & Water Channels",
    category: "Road & Drainage",
    featured: true,
  },
  {
    src: "/images/products/concrete-pavers-herringbone.jpg",
    alt: "Herringbone red and grey concrete pavers installed on driveway",
    title: "Herringbone Concrete Pavers",
    category: "Paving & Flooring",
  },
  {
    src: "/images/products/concrete-tuff-tiles-installed.jpg",
    alt: "Multi-color interlocking concrete tuff tiles installed",
    title: "Interlocking Tuff Tile Paving",
    category: "Paving & Flooring",
  },
  {
    src: "/images/products/concrete-pavers-installation.jpg",
    alt: "Active site installation of concrete pavers along landscaped walkway",
    title: "Walkway & Courtyard Paving",
    category: "Site Application",
  },
  {
    src: "/images/products/concrete-water-channel-drainage.jpg",
    alt: "Surface drainage water channel lined with interlocking pavers",
    title: "Integrated Yard Drainage",
    category: "Road & Drainage",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative bg-brand-navy-dark text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/products/solid-concrete-blocks-curing-yard.jpg"
            alt="Precast concrete blocks laid out in curing yard at concrete manufacturing plant"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071022] via-[#0B1935]/90 to-[#0B1935]/55" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            {/* Accent Eyebrow */}
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-[3px] w-10 bg-brand-red rounded-full" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-slate-200">
                Building Strength. Delivering Quality.
              </span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.1] text-white">
              MS TAWAKKAL{" "}
              <span className="block mt-1.5 text-2xl sm:text-4xl lg:text-[40px] font-bold text-slate-200">
                Concrete Products Manufacturer &amp; Supplier in Islamabad
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              <strong>MS TAWAKKAL</strong> manufactures and supplies precast
              concrete blocks, bricks, kerbstones, tuff tiles, pavers, terrazzo
              tiles, chips tiles, and concrete water channels for residential,
              commercial, and infrastructure projects across Islamabad, Taxila,
              Wah Cantt, and Rawalpindi.
            </p>

            {/* Primary & WhatsApp CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm sm:text-base font-semibold px-6 py-3.5 rounded-lg shadow-lg transition-all duration-200"
              >
                Explore Our Products
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-concrete-100 text-brand-navy text-sm sm:text-base font-semibold px-6 py-3.5 rounded-lg shadow-md transition-colors"
              >
                Request a Quotation
              </Link>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-emerald-400/60 bg-emerald-500/15 hover:bg-emerald-500/25 text-white text-sm sm:text-base font-semibold px-5 py-3.5 rounded-lg backdrop-blur-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp: {BUSINESS.phoneDisplay}
              </a>
            </div>

            {/* Verified Location Strip */}
            <div className="mt-12 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-red mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white block">
                    Islamabad Office
                  </span>
                  <span>
                    Royalium Square, Allied Bank Building, Faisal Hills
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Factory className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white block">
                    Manufacturing Plant
                  </span>
                  <span>Market Ratta Sha, GT Road, Margalla, Taxila</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORIES OVERVIEW STRIP */}
      <section className="bg-concrete-50 border-b border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRODUCT_CATEGORIES.map((category, idx) => {
              const count = PRODUCTS.filter(
                (p) => p.category === category
              ).length;
              const items = PRODUCTS.filter((p) => p.category === category)
                .map((p) => p.shortName)
                .join(" · ");

              return (
                <Link
                  key={category}
                  href={`/products?category=${encodeURIComponent(category)}`}
                  className="group bg-white rounded-xl border border-concrete-200 p-6 hover:border-brand-navy/30 hover:shadow-md transition-all flex items-start justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs font-bold text-brand-red">
                      0{idx + 1} / {count} PRODUCTS
                    </span>
                    <h2 className="mt-1 text-lg font-bold text-brand-navy group-hover:text-brand-red transition-colors">
                      {category}
                    </h2>
                    <p className="mt-1.5 text-xs text-slate-body leading-relaxed">
                      {items}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-lg bg-concrete-100 group-hover:bg-brand-navy group-hover:text-white text-brand-navy flex items-center justify-center shrink-0 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURED CONCRETE PRODUCTS CATALOGUE */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="h-[3px] w-8 bg-brand-red rounded-full" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                  Our Product Range
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Precast Concrete Products Built for Lasting Performance
              </h2>
              <p className="mt-3 text-slate-body text-base leading-relaxed">
                Explore our nine core concrete product lines manufactured for
                structural masonry, road infrastructure, drainage, and
                architectural paving.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy hover:text-brand-red transition-colors shrink-0"
            >
              View Full Catalogue
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT MS TAWAKKAL INTRODUCTION */}
      <section className="py-18 sm:py-24 bg-concrete-50 border-y border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 bg-brand-red rounded-full" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                  About MS TAWAKKAL
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight leading-tight">
                Dedicated Precast Concrete Manufacturing for Islamabad &amp;
                Taxila
              </h2>

              <p className="text-slate-body leading-relaxed">
                MS TAWAKKAL is a concrete products manufacturer and supplier
                serving homeowners, contractors, developers, and infrastructure
                projects across Islamabad, Faisal Hills, Taxila, Wah Cantt, and
                Rawalpindi.
              </p>

              <p className="text-slate-body leading-relaxed">
                By operating a dedicated manufacturing plant on GT Road,
                Margalla, Taxila alongside our customer-facing sales office in
                Faisal Hills, Islamabad, we make ordering, specification
                confirmation, and site supply straightforward and transparent.
              </p>

              <ul className="space-y-3 pt-1">
                {[
                  "Direct manufacturer supply with no unnecessary intermediaries",
                  "Focused on nine core masonry, roadwork, drainage, and paving products",
                  "Clear communication via our Islamabad office, phone, and WhatsApp",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm font-medium text-charcoal"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Learn More About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-concrete-300 bg-white hover:border-brand-navy text-brand-navy text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Visit Our Office or Plant
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-md border border-concrete-200">
                <Image
                  src="/images/products/concrete-kerbstones-yard.jpg"
                  alt="Precast concrete kerbstones stacked at MS TAWAKKAL stockyard"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-md border border-concrete-200">
                  <Image
                    src="/images/products/hollow-concrete-blocks-stack.jpg"
                    alt="Hollow concrete blocks stacked for construction supply"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="bg-brand-navy text-white rounded-xl p-5 border-l-4 border-l-brand-red">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Direct Sales Desk
                  </p>
                  <p className="mt-1 text-lg font-extrabold">
                    {BUSINESS.phoneInternational}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Call or WhatsApp for stock availability, sizes, and project
                    quotations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE MS TAWAKKAL */}
      <section className="py-18 sm:py-24 bg-brand-navy bg-blueprint-grid text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[3px] w-8 bg-brand-red rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              A Reliable Manufacturing Partner for Serious Construction
            </h2>
            <p className="mt-3 text-slate-300 text-base leading-relaxed">
              Built around straightforward manufacturing, dependable stock
              readiness, and clear coordination from factory yard to project
              site.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="bg-white/[0.04] backdrop-blur-xs border border-white/10 hover:border-brand-red/60 rounded-xl p-6 transition-colors flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-11 h-11 rounded-lg bg-brand-red/15 border border-brand-red/30 flex items-center justify-center text-brand-red">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-white/40">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. MANUFACTURING & FACTORY PHOTOGRAPHY */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="h-[3px] w-8 bg-brand-green rounded-full" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                  Manufacturing &amp; Yard
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Inside Our Production &amp; Stockyard Operations
              </h2>
              <p className="mt-3 text-slate-body text-base leading-relaxed">
                Located at Market Ratta Sha, GT Road, Margalla, Taxila, our
                manufacturing facility handles molding, curing, stacking, and
                dispatch of concrete blocks, kerbstones, tiles, and water
                channels.
              </p>
            </div>
            <Link
              href="/manufacturing"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy hover:text-brand-red transition-colors shrink-0"
            >
              Explore Manufacturing Facility
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                src: "/images/products/concrete-water-channels-production.jpg",
                alt: "Precast concrete water channels curing on pallets at MS TAWAKKAL plant",
                title: "Pallet Curing & Production Yard",
                caption:
                  "Freshly cast concrete water channels arranged on pallets for curing and dispatch.",
              },
              {
                src: "/images/products/concrete-kerbstones-factory.jpg",
                alt: "Concrete kerbstone stockyard and aggregate stockpiles",
                title: "Kerbstone Stockyard & Raw Materials",
                caption:
                  "Organized stockyard stacks ready for road and housing society orders.",
              },
              {
                src: "/images/products/concrete-tuff-tiles-yard.jpg",
                alt: "Interlocking concrete tuff tiles stacked at factory yard",
                title: "Ready-to-Dispatch Paving Stock",
                caption:
                  "Interlocking concrete tuff tiles stacked for residential and bulk loading.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group rounded-xl overflow-hidden border border-concrete-200 bg-concrete-50 shadow-xs"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-body leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PROJECTS & APPLICATIONS GALLERY */}
      <section className="py-18 sm:py-24 bg-concrete-50 border-y border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="h-[3px] w-8 bg-brand-red rounded-full" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                  Applications &amp; Site Work
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Real-World Product Applications
              </h2>
              <p className="mt-3 text-slate-body text-base leading-relaxed">
                See how our concrete kerbstones, water channels, tuff tiles, and
                pavers perform in roadwork, walkways, driveways, and drainage
                installations.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy hover:text-brand-red transition-colors shrink-0"
            >
              View All Applications
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Featured Large Application Card */}
            <div className="lg:col-span-6 relative rounded-xl overflow-hidden min-h-[340px] lg:min-h-[460px] group border border-concrete-200 shadow-sm">
              <Image
                src={PROJECT_HIGHLIGHTS[0].src}
                alt={PROJECT_HIGHLIGHTS[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-brand-navy-dark/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                <span className="inline-block bg-brand-red text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded mb-3">
                  {PROJECT_HIGHLIGHTS[0].category}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold">
                  {PROJECT_HIGHLIGHTS[0].title}
                </h3>
                <p className="mt-2 text-sm text-slate-200 max-w-md">
                  Precast concrete kerbstones paired with concave water channels
                  for clean road shoulders and stormwater management.
                </p>
              </div>
            </div>

            {/* 4 Supporting Application Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PROJECT_HIGHLIGHTS.slice(1).map((item) => (
                <div
                  key={item.title}
                  className="relative rounded-xl overflow-hidden min-h-[215px] group border border-concrete-200 shadow-sm"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/85 via-brand-navy-dark/25 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold leading-snug mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[3px] w-8 bg-brand-red rounded-full" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                  Common Questions
                </span>
              </div>
              <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-slate-body leading-relaxed">
                Answers to common enquiries regarding our concrete product
                range, locations, ordering process, and serviceable areas.
              </p>
              <div className="pt-2">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-navy hover:text-brand-red transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-red" />
                  Have another question? Call {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FAQAccordion items={FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. STRONG FINAL QUOTATION CTA */}
      <FinalCTASection />
    </>
  );
}
