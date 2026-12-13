"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  ArrowRight,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products", hasDropdown: true },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-concrete-200 shadow-[0_1px_12px_rgba(11,25,53,0.06)]">
      {/* Top Utility Bar (Desktop) */}
      <div className="hidden lg:block bg-brand-navy text-white/85 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" />
              <span>Office: Faisal Hills, Islamabad</span>
            </span>
            <span className="text-white/30">|</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Plant: GT Road, Margalla, Taxila</span>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-white/80 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-red" />
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[76px] flex items-center justify-between gap-4">
        {/* Official Brand Logo */}
        <Link
          href="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy rounded"
          aria-label="MS TAWAKKAL Home"
        >
          <div className="relative h-12 sm:h-14 w-[195px] sm:w-[230px] overflow-hidden">
            <Image
              src={BUSINESS.logos.light}
              alt="MS TAWAKKAL — Concrete Products Manufacturer & Supplier"
              fill
              priority
              sizes="(max-width: 640px) 195px, 230px"
              className="object-contain object-left mix-blend-multiply"
            />
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.href}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setProductsOpen((prev) => !prev)}
                  aria-expanded={productsOpen}
                  className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold rounded-md transition-colors ${
                    isActive(item.href)
                      ? "text-brand-red"
                      : "text-charcoal hover:text-brand-navy"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      productsOpen ? "rotate-180 text-brand-red" : ""
                    }`}
                  />
                </button>

                {/* Mega Dropdown */}
                {productsOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[640px]">
                    <div className="bg-white rounded-xl border border-concrete-200 border-t-[3px] border-t-brand-red shadow-2xl p-6">
                      <div className="flex items-center justify-between pb-4 mb-4 border-b border-concrete-100">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                            Product Catalogue
                          </p>
                          <p className="text-sm font-bold text-brand-navy">
                            Precast Concrete Products
                          </p>
                        </div>
                        <Link
                          href="/products"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy hover:text-brand-red transition-colors"
                        >
                          View All 9 Products
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-3 gap-5">
                        {PRODUCT_CATEGORIES.map((category) => (
                          <div key={category}>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-body mb-2.5">
                              {category}
                            </p>
                            <ul className="space-y-1.5">
                              {PRODUCTS.filter(
                                (p) => p.category === category
                              ).map((product) => (
                                <li key={product.slug}>
                                  <Link
                                    href={`/products/${product.slug}`}
                                    className="block py-1 text-sm font-medium text-charcoal hover:text-brand-red transition-colors"
                                  >
                                    {product.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm font-semibold rounded-md transition-colors ${
                  isActive(item.href)
                    ? "text-brand-red"
                    : "text-charcoal hover:text-brand-navy"
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute left-3.5 right-3.5 bottom-0.5 h-0.5 bg-brand-red rounded-full" />
                )}
              </Link>
            )
          )}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md"
          >
            Request a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={BUSINESS.phoneHref}
            aria-label="Call MS TAWAKKAL"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-concrete-200 text-brand-navy hover:bg-concrete-50 transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-brand-navy text-white hover:bg-brand-navy-dark transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-concrete-200 max-h-[calc(100vh-76px)] overflow-y-auto shadow-xl">
          <div className="px-4 py-5 space-y-1">
            {NAV_LINKS.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.href}
                  className="border-b border-concrete-100 pb-2"
                >
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between py-3 px-2 text-base font-semibold text-charcoal"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileProductsOpen ? "rotate-180 text-brand-red" : ""
                      }`}
                    />
                  </button>
                  {mobileProductsOpen && (
                    <div className="pl-3 pr-2 pb-2 space-y-1">
                      <Link
                        href="/products"
                        className="block py-2 text-sm font-semibold text-brand-red"
                      >
                        All Products (9)
                      </Link>
                      {PRODUCTS.map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          className="block py-1.5 text-sm text-slate-body hover:text-brand-navy"
                        >
                          {product.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block py-3 px-2 text-base font-semibold border-b border-concrete-100 ${
                    isActive(item.href) ? "text-brand-red" : "text-charcoal"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}

            <div className="pt-4 space-y-3">
              <Link
                href="/quote"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors"
              >
                Request a Quotation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-3.5 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp: {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
