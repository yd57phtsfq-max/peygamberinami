"use client";

import { useRouter } from "next/navigation";

export function BackToProductButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="inline-flex items-center justify-center rounded-full border border-white/15 bg-black/30 px-4 py-1.5 text-[11px] font-medium text-neutral-100 shadow-sm hover:border-white/30 hover:bg-black/50 transition"
    >
      ← Ürün sayfasına geri dön
    </button>
  );
}


