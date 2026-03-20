"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Cihazlar sıfır ve orijinal mi?",
    a: "Evet, tüm cihazlarımız orijinal, faturalı ve garanti kapsamındadır.",
  },
  {
    q: "Garanti süresi nedir?",
    a: "Standart üretici garantisi sunulur. Detayları WhatsApp üzerinden iletebiliriz.",
  },
  {
    q: "Ödemeyi nasıl yapıyorum?",
    a: "Tüm süreç ve ödeme adımları size WhatsApp üzerinden adım adım anlatılır.",
  },
];

export function FaqMiniSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 lg:px-6 xl:px-8 mt-6 mb-4">
      <h2 className="text-sm md:text-base font-semibold mb-2 text-neutral-50">
        Sık sorulan 3 soru
      </h2>
      <div className="grid gap-2 md:grid-cols-3 md:gap-3">
        {faqs.map((item, idx) => {
          const open = openIndex === idx;
          return (
            <button
              key={item.q}
              onClick={() => setOpenIndex(open ? null : idx)}
              className="w-full text-left rounded-2xl border border-white/5 bg-neutral-900/70 px-3 py-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs md:text-sm font-medium text-neutral-50">
                  {item.q}
                </span>
                <span className="text-xs text-neutral-400">
                  {open ? "-" : "+"}
                </span>
              </div>
              {open && (
                <p className="mt-1.5 text-[11px] text-neutral-300">
                  {item.a}
                </p>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}




