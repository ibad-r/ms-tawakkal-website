"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function ProductsCatalogueClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const [selected, setSelected] = useState<"All" | ProductCategory>("All");

  useEffect(() => {
    if (
      initialCategory &&
      PRODUCT_CATEGORIES.includes(initialCategory as ProductCategory)
    ) {
      setSelected(initialCategory as ProductCategory);
    }
  }, [initialCategory]);

  const filteredProducts =
    selected === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selected);

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10">
        <button
          type="button"
          onClick={() => setSelected("All")}
          className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            selected === "All"
              ? "bg-brand-navy text-white shadow-sm"
              : "bg-concrete-100 text-charcoal hover:bg-concrete-200"
          }`}
        >
          All Products ({PRODUCTS.length})
        </button>

        {PRODUCT_CATEGORIES.map((category) => {
          const count = PRODUCTS.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                selected === category
                  ? "bg-brand-red text-white shadow-sm"
                  : "bg-concrete-100 text-charcoal hover:bg-concrete-200"
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
