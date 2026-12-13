import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { getProductWhatsAppUrl } from "@/data/business";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group bg-white rounded-xl border border-concrete-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-concrete-100 block"
      >
        <Image
          src={product.primaryImage}
          alt={product.primaryImageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-brand-navy/90 backdrop-blur-xs text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded">
          {product.category}
        </span>
      </Link>

      {/* Thin Brand Accent Rule */}
      <div className="h-[3px] w-full bg-concrete-200 group-hover:bg-brand-red transition-colors duration-300" />

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-red transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-slate-body leading-relaxed line-clamp-3 flex-1">
          {product.shortDescription}
        </p>

        {/* Actions */}
        <div className="mt-5 pt-4 border-t border-concrete-100 flex items-center justify-between gap-3">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-navy hover:text-brand-red transition-colors"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <a
            href={getProductWhatsAppUrl(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-md transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
