import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ChevronRight,
  Phone,
  MessageCircle,
  MapPin,
  Factory,
  CheckCircle2,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/data/business";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quotation | Concrete Blocks, Kerbstones & Pavers",
  description:
    "Request a project quotation from MS TAWAKKAL for hollow & solid concrete blocks, bricks, kerbstones, tuff tiles, pavers, terrazzo tiles, chips tiles, and water channels in Islamabad, Taxila, Wah Cantt, and Rawalpindi.",
  alternates: {
    canonical: "/quote",
  },
  openGraph: {
    title: "Request a Quotation | MS TAWAKKAL — Islamabad",
    description:
      "Request a quotation from MS TAWAKKAL for precast concrete blocks, kerbstones, tuff tiles, pavers, terrazzo tiles, chips tiles, and water channels.",
    url: "/quote",
    siteName: "MS TAWAKKAL",
  },
};

export default function QuotePage() {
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
            <span className="text-white font-semibold">Request a Quote</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="h-[3px] w-8 bg-brand-red rounded-full" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
                Project Quotation
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Request a Product Quotation
            </h1>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Share your required concrete product, estimated quantity, and
              delivery location. Our team will confirm available sizes, stock
              readiness, and pricing for your site.
            </p>
          </div>
        </div>
      </section>

      {/* Main Quote Layout */}
      <section className="py-14 sm:py-20 bg-concrete-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Form */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-concrete-200 p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-extrabold text-brand-navy">
                  Quotation Enquiry Form
                </h2>
                <p className="mt-1.5 text-sm text-slate-body">
                  Fields marked with <span className="text-brand-red">*</span>{" "}
                  are required so our sales desk can prepare an accurate
                  response.
                </p>
              </div>
              <Suspense
                fallback={
                  <div className="text-sm text-slate-body">
                    Loading quotation form...
                  </div>
                }
              >
                <QuoteForm />
              </Suspense>
            </div>

            {/* Right: Direct Assistance Card */}
            <aside className="lg:col-span-4 space-y-5">
              <div className="bg-brand-navy text-white rounded-2xl border-t-4 border-t-brand-red p-6 space-y-5 shadow-md">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Prefer to Call or Message Directly?
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-2 inline-flex items-center gap-2 text-2xl font-extrabold text-white hover:text-emerald-400 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-brand-red" />
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-4 py-3 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Sales Desk
                </a>

                <div className="pt-4 border-t border-white/15 space-y-3 text-xs text-slate-300">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block">
                        Islamabad Office
                      </span>
                      <span>{BUSINESS.office.fullAddress}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Factory className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block">
                        Manufacturing Plant
                      </span>
                      <span>{BUSINESS.factory.fullAddress}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-concrete-200 p-6 space-y-3">
                <h3 className="text-sm font-bold text-brand-navy">
                  Serviceable Delivery Areas
                </h3>
                <ul className="space-y-2">
                  {BUSINESS.serviceAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2 text-xs text-slate-body"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-green shrink-0" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
