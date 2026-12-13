"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

interface ProductGalleryProps {
  images: GalleryImage[];
  productName: string;
}

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const current = images[activeIndex] ?? images[0];

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-concrete-100 border border-concrete-200 shadow-sm group">
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`View larger image of ${productName}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-brand-navy/85 hover:bg-brand-navy text-white text-xs font-semibold px-3 py-2 rounded-lg backdrop-blur-xs transition-colors"
        >
          <Expand className="w-3.5 h-3.5" />
          Zoom
        </button>
      </div>

      {/* Caption */}
      {current.caption && (
        <p className="text-xs text-slate-body">{current.caption}</p>
      )}

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
          {images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                idx === activeIndex
                  ? "border-brand-red ring-2 ring-brand-red/20"
                  : "border-concrete-200 opacity-75 hover:opacity-100"
              }`}
              aria-label={`View photo ${idx + 1} of ${productName}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="100px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} photo preview`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative w-full max-w-4xl aspect-[4/3] rounded-xl overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
