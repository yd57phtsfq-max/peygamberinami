"use client";

import { useState } from "react";

const OPTIONS = [6, 12, 18] as const;

type Props = {
  basePrice: number;
  downPayment?: number;
  defaultMonths?: 6 | 12 | 18;
};

export function InstallmentSelector({
  basePrice,
  downPayment,
  defaultMonths = 18,
}: Props) {
  const [months, setMonths] = useState<6 | 12 | 18>(defaultMonths);
  const monthly = Math.round(basePrice / months);

  return (
    <div className="rounded-2xl border border-white/5 bg-neutral-900/70 p-4 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs text-neutral-400">Peşin fiyat</div>
          <div className="font-semibold text-lg">
            {basePrice.toLocaleString("tr-TR")} TL
          </div>
          {downPayment != null && (
            <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              Peşinat: {downPayment.toLocaleString("tr-TR")} TL
            </div>
          )}
        </div>
        <div className="text-right">
          <div className="text-[11px] text-neutral-400 mb-1">
            Taksit seçin
          </div>
          <div className="inline-flex rounded-full border border-white/10 bg-neutral-900/80 p-0.5 text-xs">
            {OPTIONS.map((m) => {
              const active = months === m;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonths(m)}
                  className={`px-4 py-2 rounded-full transition font-medium ${
                    active
                      ? "bg-amber-500 text-neutral-950"
                      : "text-neutral-400 hover:text-neutral-200"
                  }`}
                >
                  {m} ay
                </button>
              );
            })}
          </div>
          <div className="mt-2 text-sm">
            <span className="text-neutral-400">{months} ay vade farksız</span>
            <div className="font-semibold text-amber-300 text-lg">
              {monthly.toLocaleString("tr-TR")} TL / ay
            </div>
          </div>
        </div>
      </div>
      <p className="text-xs text-neutral-300">
        Toplam {basePrice.toLocaleString("tr-TR")} TL, {months} eşit taksitte
        vade farksız. Kesin limit ve onay WhatsApp üzerinden size özel
        oluşturulur.
      </p>
    </div>
  );
}

