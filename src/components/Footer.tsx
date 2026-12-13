import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MapPin,
  Factory,
  MessageCircle,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";
import { PRODUCTS } from "@/data/products";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D1526] text-white border-t border-white/10">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <div className="relative h-14 w-[240px] rounded overflow-hidden">
                <Image
                  src={BUSINESS.logos.dark}
                  alt="MS TAWAKKAL Official Logo"
                  fill
                  sizes="240px"
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Manufacturer and supplier of precast concrete blocks, bricks,
              kerbstones, tuff tiles, pavers, terrazzo tiles, chips tiles, and
              water channels serving Islamabad, Taxila, Wah Cantt, and
              Rawalpindi.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-green hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white/50 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-red rounded-full" />
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-white transition-colors"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/manufacturing"
                  className="hover:text-white transition-colors"
                >
                  Manufacturing &amp; Factory
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-white transition-colors"
                >
                  Projects &amp; Applications
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="hover:text-white transition-colors"
                >
                  Request a Quotation
                </Link>
              </li>
            </ul>
          </div>

          {/* Products Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-red rounded-full" />
              Concrete Products
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & Contact Column */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-brand-green rounded-full" />
              Locations &amp; Contact
            </h3>

            {/* Direct Phone */}
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-brand-red mt-1 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">
                  Phone / WhatsApp
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="text-base font-bold text-white hover:text-emerald-400 transition-colors"
                >
                  {BUSINESS.phoneInternational}
                </a>
              </div>
            </div>

            {/* Customer-Facing Office */}
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-brand-red mt-1 shrink-0" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Islamabad Office
                </p>
                <p className="text-sm text-slate-300 leading-relaxed mt-0.5">
                  {BUSINESS.office.fullAddress}
                </p>
                <a
                  href={BUSINESS.office.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:underline mt-1"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Manufacturing Plant */}
            <div className="flex items-start gap-3">
              <Factory className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Manufacturing Factory
                </p>
                <p className="text-sm text-slate-300 leading-relaxed mt-0.5">
                  {BUSINESS.factory.fullAddress}
                </p>
                <a
                  href={BUSINESS.factory.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:underline mt-1"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-[#080E1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 sm:pr-44 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Serving {BUSINESS.serviceAreas.slice(0, 5).join(" · ")} &amp; Nearby
            Areas
          </p>
        </div>
      </div>
    </footer>
  );
}
