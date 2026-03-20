"use client";

import { useState } from "react";
import { products, type Brand } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const brandTabs: { id: Brand; label: string }[] = [
  { id: "apple", label: "iPhone Modelleri" },
  { id: "samsung", label: "Samsung Modelleri" },
  { id: "xiaomi", label: "Xiaomi Modelleri" },
];

export function BrandFilterSection() {
  const [activeBrand, setActiveBrand] = useState<Brand>("apple");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = products.filter((p) => p.brand === activeBrand);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = filtered.slice(startIndex, startIndex + pageSize);

  return (
    <section
      id="tum-urunler"
      className="mx-auto w-full max-w-6xl px-4 lg:px-6 xl:px-8 mt-8 mb-6 space-y-4"
    >
      <div className="inline-flex rounded-full border border-white/10 bg-neutral-900/80 p-1 text-xs">
        {brandTabs.map((tab) => {
          const active = tab.id === activeBrand;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveBrand(tab.id);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-full transition text-[11px] ${
                active
                  ? "bg-amber-500 text-neutral-950 font-semibold"
                  : "text-neutral-300"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 md:gap-4 md:grid-cols-2 xl:grid-cols-3">
        {pageItems.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            emphasis={activeBrand === "apple" ? "large" : "normal"}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-1 text-[11px] text-neutral-300">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className={`rounded-full px-3 py-1 border text-[11px] transition ${
              currentPage === 1
                ? "border-white/5 text-neutral-500 cursor-default"
                : "border-white/15 text-neutral-100 hover:border-amber-400/60 hover:bg-amber-500/10"
            }`}
          >
            Önceki
          </button>
          <span className="px-2">
            Sayfa <span className="font-semibold">{currentPage}</span> /{" "}
            {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className={`rounded-full px-3 py-1 border text-[11px] transition ${
              currentPage === totalPages
                ? "border-white/5 text-neutral-500 cursor-default"
                : "border-white/15 text-neutral-100 hover:border-amber-400/60 hover:bg-amber-500/10"
            }`}
          >
            Sonraki
          </button>
        </div>
      )}
    </section>
  );
}




