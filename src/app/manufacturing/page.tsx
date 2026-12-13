import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Factory,
  MapPin,
  ExternalLink,
  Ruler,
  Layers,
  Truck,
  Info,
} from "lucide-react";
import { BUSINESS } from "@/data/business";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata: Metadata = {
  title: "Manufacturing & Factory | Taxila Concrete Plant",
  description:
    "Explore MS Tawakkal Kerbstone & Block Factory at Market Ratta Sha, GT Road, Margalla, Taxila—real yard photography of concrete blocks, kerbstones, tuff tiles, and water channels.",
  alternates: {
    canonical: "/manufacturing",
  },
  openGraph: {
    title: "Manufacturing & Factory | MS TAWAKKAL",
    description:
      "Explore MS Tawakkal Kerbstone & Block Factory at Market Ratta Sha, GT Road, Margalla, Taxila.",
    url: "/manufacturing",
    siteName: "MS TAWAKKAL",
  },
};

const FACTORY_GALLERY = [
  {
    src: "/images/products/concrete-water-channels-production.jpg",
    alt: "Concrete water channels curing on wooden pallets at MS TAWAKKAL plant",
    title: "Production & Pallet Curing Yard",
    description:
      "Freshly molded precast concrete water channels arranged on pallets for curing and dispatch.",
  },
  {
    src: "/images/products/concrete-kerbstones-factory.jpg",
    alt: "Concrete kerbstone stockyard and aggregate piles at factory",
    title: "Kerbstone Yard & Aggregate Stock",
    description:
      "Finished concrete kerbstones stacked alongside raw aggregate stockpiles at our manufacturing site.",
  },
  {
    src: "/images/products/solid-concrete-blocks-curing-yard.jpg",
    alt: "Rows of solid concrete blocks in outdoor curing yard",
    title: "Block Curing Lines",
    description:
      "Systematic open-yard block rows arranged for clean handling and curing prior to dispatch.",
  },
  {
    src: "/images/products/concrete-kerbstones-yard.jpg",
    alt: "Stacked chamfered concrete kerbstones ready for dispatch",
    title: "Chamfered Kerbstone Inventory",
    description:
      "High-volume kerbstone stacks prepared for housing societies and road contractors.",
  },
  {
    src: "/images/products/concrete-tuff-tiles-yard.jpg",
    alt: "Stacked interlocking concrete tuff tiles in factory yard",
    title: "Interlocking Tuff Tile Stock",
    description:
      "Stacked interlocking tuff tiles ready for loading and site delivery.",
  },
  {
    src: "/images/products/concrete-tuff-tiles-hex.jpg",
    alt: "Hexagonal concrete tuff tiles stacked at yard",
    title: "Hexagonal Paving Units",
    description:
      "Precision-molded hexagonal concrete tiles organized in yard stacks.",
  },
  {
    src: "/images/products/concrete-kerbstone-inspection.jpg",
    alt: "Measuring tape checking concrete kerbstone dimensions",
    title: "Dimensional Verification",
    description:
      "Physical measurement checks conducted on finished precast units before dispatch.",
  },
  {
    src: "/images/products/concrete-water-channel-check.jpg",
    alt: "Thickness check on precast concrete water channel",
    title: "Profile & Thickness Inspection",
    description:
      "Verification of wall thickness and concave dish profile on concrete water channels.",
  },
];

export default function ManufacturingPage() {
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
            <span className="text-white font-semibold">
              Manufacturing &amp; Factory
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[3px] w-8 bg-brand-green rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                Production Facility
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Manufacturing &amp; Factory Operations
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Our manufacturing facility —{" "}
              <strong className="text-white">{BUSINESS.factory.name}</strong> —
              is located on GT Road, Margalla, Taxila, positioned for practical
              raw material access and efficient dispatch to Islamabad, Faisal
              Hills, Wah Cantt, and Rawalpindi.
            </p>
          </div>
        </div>
      </section>

      {/* Facility Overview Strip */}
      <section className="bg-concrete-50 border-b border-concrete-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-concrete-200 p-6">
              <Factory className="w-6 h-6 text-brand-red mb-3" />
              <h2 className="text-base font-bold text-brand-navy">
                Dedicated Production Plant
              </h2>
              <p className="mt-1.5 text-sm text-slate-body leading-relaxed">
                Focused precast production of blocks, bricks, kerbstones, tuff
                tiles, pavers, terrazzo, chips tiles, and water channels.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-concrete-200 p-6">
              <Ruler className="w-6 h-6 text-brand-green mb-3" />
              <h2 className="text-base font-bold text-brand-navy">
                Physical Dimensional Checks
              </h2>
              <p className="mt-1.5 text-sm text-slate-body leading-relaxed">
                Visual and dimensional checks on finished units so blocks,
                kerbstones, and channels align cleanly on site.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-concrete-200 p-6">
              <Truck className="w-6 h-6 text-brand-navy mb-3" />
              <h2 className="text-base font-bold text-brand-navy">
                GT Road Dispatch Access
              </h2>
              <p className="mt-1.5 text-sm text-slate-body leading-relaxed">
                Located directly on GT Road, Margalla, Taxila for convenient
                heavy-vehicle loading and regional delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Factory & Stockyard Photography */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red mb-2">
              Factory &amp; Yard Photography
            </p>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Production Yard, Curing &amp; Ready Stock
            </h2>
            <p className="mt-2 text-slate-body text-sm sm:text-base">
              Authentic photographs of our precast concrete stockyard, curing
              lines, and dimensional checks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACTORY_GALLERY.map((item) => (
              <figure
                key={item.title}
                className="group rounded-xl overflow-hidden border border-concrete-200 bg-concrete-50 shadow-xs flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="p-4 flex-1">
                  <h3 className="text-sm font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-body leading-relaxed">
                    {item.description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Editable Notice for Future Machinery / Testing Documentation */}
          <div className="mt-12 rounded-xl border border-concrete-200 bg-concrete-50 p-6 flex items-start gap-4">
            <Info className="w-5 h-5 text-brand-navy shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-brand-navy">
                Visit Our Factory to Inspect Stock in Person
              </h3>
              <p className="text-sm text-slate-body leading-relaxed">
                Contractors, engineers, and project owners are welcome to visit{" "}
                <strong>{BUSINESS.factory.fullAddress}</strong> to inspect
                finished blocks, kerbstones, pavers, and water channels directly
                at the yard. Please call{" "}
                <a
                  href={BUSINESS.phoneHref}
                  className="font-semibold text-brand-navy hover:text-brand-red"
                >
                  {BUSINESS.phoneDisplay}
                </a>{" "}
                before visiting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Factory Location Card */}
      <section className="py-14 bg-concrete-50 border-t border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl border border-concrete-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-green">
                <MapPin className="w-4 h-4" />
                Manufacturing Plant Address
              </div>
              <h2 className="text-2xl font-extrabold text-brand-navy">
                {BUSINESS.factory.name}
              </h2>
              <p className="text-sm sm:text-base text-charcoal">
                {BUSINESS.factory.fullAddress}
              </p>
              <p className="text-xs text-slate-body">
                Note: For office meetings and quotation paperwork in Islamabad,
                please visit our separate office at Royalium Square, Faisal
                Hills, Islamabad.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BUSINESS.factory.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
              >
                Open Plant in Google Maps
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border border-concrete-300 hover:border-brand-navy text-brand-navy text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
              >
                <Layers className="w-4 h-4" />
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
