import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Phone,
  Info,
} from "lucide-react";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { BUSINESS, getProductWhatsAppUrl } from "@/data/business";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import FinalCTASection from "@/components/FinalCTASection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: {
      absolute: product.seoTitle,
    },
    description: product.seoDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      type: "website",
      siteName: BUSINESS.name,
      title: product.seoTitle,
      description: product.seoDescription,
      url: `${BUSINESS.siteUrl.replace(/\/$/, "")}/products/${product.slug}`,
      images: [
        {
          url: product.primaryImage,
          alt: product.primaryImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.seoTitle,
      description: product.seoDescription,
      images: [product.primaryImage],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.introduction,
    image: `${BUSINESS.siteUrl}${product.primaryImage}`,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: BUSINESS.name,
    },
    manufacturer: {
      "@type": "Organization",
      name: BUSINESS.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-concrete-50 border-b border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-body"
          >
            <Link href="/" className="hover:text-brand-navy transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-concrete-300" />
            <Link
              href="/products"
              className="hover:text-brand-navy transition-colors"
            >
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-concrete-300" />
            <span className="font-semibold text-brand-navy">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Split Product Hero */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Gallery */}
            <div className="lg:col-span-6">
              <ProductGallery
                images={product.gallery}
                productName={product.name}
              />
            </div>

            {/* Right: Product Info & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2.5 mb-3">
                  <span className="h-[3px] w-8 bg-brand-red rounded-full" />
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                    {product.category}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                  {product.name}
                </h1>
              </div>

              <p className="text-base text-slate-body leading-relaxed">
                {product.introduction}
              </p>

              {/* Key Highlights */}
              <div className="bg-concrete-50 rounded-xl border border-concrete-200 p-5 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                  Key Product Highlights
                </h2>
                <ul className="space-y-2.5">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                <Link
                  href={`/quote?product=${encodeURIComponent(product.name)}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-sm transition-colors"
                >
                  Request Product Quotation
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={getProductWhatsAppUrl(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-concrete-100 text-xs text-slate-body">
                <span>Need immediate confirmation on stock or sizes?</span>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-1.5 font-bold text-brand-navy hover:text-brand-red transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-red" />
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications & Specifications */}
      <section className="py-14 sm:py-20 bg-concrete-50 border-y border-concrete-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Applications */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red mb-2">
                Where It&apos;s Used
              </p>
              <h2 className="text-2xl font-extrabold text-brand-navy">
                Typical Applications
              </h2>
            </div>

            <div className="space-y-3">
              {product.applications.map((app, idx) => (
                <div
                  key={app}
                  className="bg-white rounded-xl border border-concrete-200 p-4 flex items-start gap-3.5 shadow-2xs"
                >
                  <span className="font-mono text-xs font-bold text-brand-red bg-red-50 px-2 py-1 rounded shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-sm font-medium text-charcoal leading-relaxed">
                    {app}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Specifications */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green mb-2">
                Product Details
              </p>
              <h2 className="text-2xl font-extrabold text-brand-navy">
                Available Sizes &amp; Specifications
              </h2>
            </div>

            <div className="bg-white rounded-xl border border-concrete-200 overflow-hidden shadow-xs">
              <div className="divide-y divide-concrete-100">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 px-5 py-4"
                  >
                    <dt className="sm:col-span-4 text-xs font-bold uppercase tracking-wider text-brand-navy">
                      {spec.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm text-charcoal">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </div>

              <div className="bg-concrete-50 px-5 py-4 border-t border-concrete-200 flex items-start gap-3 text-xs text-slate-body">
                <Info className="w-4 h-4 text-brand-navy shrink-0 mt-0.5" />
                <p>
                  Exact dimensions, thickness options, and pricing are confirmed
                  based on your project requirements and current yard stock.{" "}
                  <a
                    href={getProductWhatsAppUrl(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-green hover:underline"
                  >
                    Message us on WhatsApp
                  </a>{" "}
                  for immediate specification sheets and rates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red mb-2">
                Related Products
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
                Other Concrete Products You May Need
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-red transition-colors"
            >
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.slug} product={rel} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection
        title={`Need a Quotation for ${product.name}?`}
        subtitle={`Share your required quantity and delivery location in Islamabad, Taxila, Wah Cantt, or Rawalpindi for a prompt quotation on ${product.name}.`}
        whatsappMessage={`Assalam-o-Alaikum MS TAWAKKAL, I would like a quotation for ${product.name}.`}
      />
    </>
  );
}
