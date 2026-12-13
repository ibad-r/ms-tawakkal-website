import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32 bg-concrete-50">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-5">
        <p className="font-mono text-sm font-bold text-brand-red">404 ERROR</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-slate-body leading-relaxed">
          The page you are looking for may have been moved or does not exist.
          Explore our concrete products or return to the MS TAWAKKAL homepage.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy-dark text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
          >
            Browse Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
