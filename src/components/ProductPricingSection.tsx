"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { InstallmentSelector } from "@/components/InstallmentSelector";
import { WhatsappButton } from "@/components/WhatsappButton";

type Props = {
  product: Product;
};

const CAPACITY_OPTIONS = [256, 512, 1024] as const;

export function ProductPricingSection({ product }: Props) {
  const hasCapacityOptions = product.brand === "apple";
  const [capacity, setCapacity] = useState<(typeof CAPACITY_OPTIONS)[number]>(
    256
  );

  const capacityIndex = hasCapacityOptions
    ? CAPACITY_OPTIONS.indexOf(capacity)
    : 0;
  const adjustedBasePrice = product.basePrice + capacityIndex * 5000;

  return (
    <div className="space-y-4 md:space-y-5">
      {/* Kapasite seçimi (sadece iPhone'lar için) */}
      {hasCapacityOptions && (
        <section className="space-y-2 text-xs">
          <p className="text-[11px] font-medium text-neutral-200 md:text-xs">
            Depolama kapasitesi
          </p>
          <div className="inline-flex rounded-full border border-white/10 bg-neutral-900/80 p-0.5 text-[11px] md:text-xs">
            {CAPACITY_OPTIONS.map((option) => {
              const active = capacity === option;
              const label =
                option === 1024 ? "1 TB" : `${option.toLocaleString("tr-TR")} GB`;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCapacity(option)}
                  className={`px-3 py-1.5 rounded-full transition font-semibold md:px-4 md:py-2 ${
                    active
                      ? "bg-amber-500 text-neutral-950"
                      : "text-neutral-300 hover:text-neutral-100"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="text-[10px] text-neutral-400">
            Kapasite arttıkça cihazın peşin fiyatı her adımda{" "}
            <span className="font-semibold text-amber-300">5.000 TL</span>{" "}
            artar.
          </p>
        </section>
      )}

      {/* Fiyat & taksit seçimi */}
      <InstallmentSelector
        basePrice={adjustedBasePrice}
        downPayment={product.downPayment}
        defaultMonths={18}
      />

      {/* Sticky WhatsApp */}
      <section className="sticky bottom-3 mt-2">
        <div className="rounded-2xl border border-amber-500/50 bg-amber-500/15 p-4 space-y-3 backdrop-blur">
          <p className="text-xs text-amber-100">
            Bu ürünle ilgili detaylı bilgi ve teklif almak için WhatsApp’tan
            yazın.
          </p>
          <WhatsappButton
            message={product.whatsappMessageTemplate}
            label="WhatsApp’tan yaz"
            fullWidth
          />
        </div>
      </section>
    </div>
  );
}


