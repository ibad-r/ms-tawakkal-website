import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, ArrowRight, FolderPlus } from "lucide-react";
import FinalCTASection from "@/components/FinalCTASection";

export const metadata: Metadata = {
  title: "Projects & Applications | Concrete Work Gallery",
  description:
    "View real-world applications of MS TAWAKKAL concrete kerbstones, water channels, tuff tiles, concrete pavers, and solid blocks across roadwork and paving sites.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Applications | MS TAWAKKAL",
    description:
      "View real-world applications of MS TAWAKKAL concrete kerbstones, water channels, tuff tiles, concrete pavers, and solid blocks.",
    url: "/projects",
    siteName: "MS TAWAKKAL",
  },
};

const APPLICATION_GALLERY = [
  {
    src: "/images/products/concrete-water-channels-roadside.jpg",
    alt: "Roadside concrete water channels and kerbstones installed along a paved road",
    title: "Roadside Kerbstones & Surface Water Channels",
    category: "Road & Drainage",
    productSlug: "concrete-water-channels",
    description:
      "Precast concrete kerbstones aligned with concave drainage water channels along a main road shoulder.",
  },
  {
    src: "/images/products/concrete-pavers-herringbone.jpg",
    alt: "Red and grey concrete pavers installed in herringbone pattern",
    title: "Herringbone Concrete Paver Walkway & Driveway",
    category: "Paving & Flooring",
    productSlug: "concrete-pavers",
    description:
      "Alternating red and grey rectangular concrete pavers laid in a classic herringbone bond.",
  },
  {
    src: "/images/products/concrete-tuff-tiles-installed.jpg",
    alt: "Multi-color interlocking zig-zag concrete tuff tiles installed",
    title: "Multi-Tone Interlocking Tuff Tile Paving",
    category: "Paving & Flooring",
    productSlug: "concrete-tuff-tiles",
    description:
      "Interlocking zig-zag concrete tuff tiles laid in contrasting architectural bands.",
  },
  {
    src: "/images/products/concrete-pavers-installation.jpg",
    alt: "Active on-site installation of concrete pavers along a landscaped path",
    title: "Landscaped Pathway & Courtyard Paving",
    category: "Site Installation",
    productSlug: "concrete-pavers",
    description:
      "On-site laying of red and grey concrete pavers bordered with edging kerbs.",
  },
  {
    src: "/images/products/concrete-water-channel-drainage.jpg",
    alt: "Precast concrete water channel integrated between interlocking pavers",
    title: "Integrated Paved Yard Drainage Channel",
    category: "Road & Drainage",
    productSlug: "concrete-water-channels",
    description:
      "Linear precast water channel installed flush between interlocking paving blocks for clean runoff.",
  },
  {
    src: "/images/products/solid-concrete-blocks-site.jpg",
    alt: "Solid concrete blocks stacked on a structural construction site",
    title: "Structural Masonry Block Supply",
    category: "Blocks & Masonry",
    productSlug: "solid-concrete-blocks",
    description:
      "Solid concrete blocks staged on site for commercial and residential structural walls.",
  },
];

export default function ProjectsPage() {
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
              Projects &amp; Applications
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[3px] w-8 bg-brand-red rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                Work &amp; Applications
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Projects &amp; Product Applications
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Real-world installations demonstrating how MS TAWAKKAL precast
              concrete products perform across roads, drainage lines, walkways,
              driveways, and structural masonry sites.
            </p>
          </div>
        </div>
      </section>

      {/* Application Gallery Grid */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {APPLICATION_GALLERY.map((item) => (
              <article
                key={item.title}
                className="group bg-white rounded-xl border border-concrete-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-concrete-100">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-brand-navy/90 text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded">
                    {item.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h2 className="text-lg font-bold text-brand-navy">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-body leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-concrete-100">
                    <Link
                      href={`/products/${item.productSlug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-navy hover:text-brand-red transition-colors"
                    >
                      View Related Product
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Expandable Completed Projects Placeholder */}
          <div className="mt-14 rounded-2xl border-2 border-dashed border-concrete-300 bg-concrete-50 p-8 sm:p-10 text-center max-w-3xl mx-auto">
            <div className="w-12 h-12 rounded-xl bg-white border border-concrete-200 flex items-center justify-center mx-auto mb-4 text-brand-navy">
              <FolderPlus className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-bold text-brand-navy">
              Featured Project Case Studies — Ready to Populate
            </h2>
            <p className="mt-2 text-sm text-slate-body leading-relaxed">
              This section is structured to showcase named residential,
              commercial, and housing society projects once confirmed project
              photographs and client permissions are supplied by MS TAWAKKAL.
            </p>
            <div className="mt-5">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Discuss Your Project Requirements
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
