"use client";

import Link from "next/link";
import { buildWhatsappUrl } from "@/lib/whatsapp";

export function Header() {
  const url = buildWhatsappUrl(
    "Merhaba, iPhone kampanyalarınız ve 18 aya kadar vade farksız taksit seçenekleri hakkında bilgi almak istiyorum."
  );

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-neutral-950/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-2.5 lg:px-6 xl:px-8">
        <Link href="/" className="flex items-center gap-2 text-neutral-50">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-neutral-900 text-lg">
            
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">
              Sevil İletişim
            </div>
            <div className="text-[10px] text-neutral-400">
              Telefon satış &amp; taksitlendirme
            </div>
          </div>
        </Link>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-3 py-1.5 text-[11px] font-semibold text-neutral-950 shadow-lg shadow-amber-500/30 md:px-4 md:py-2 md:text-xs"
        >
          <span className="hidden md:inline">WhatsApp&apos;tan sor</span>
          <span className="md:hidden">WhatsApp</span>
        </a>
      </div>

      <div className="bg-amber-500/10 border-t border-b border-amber-500/20">
        <div className="mx-auto w-full max-w-6xl px-4 py-1.5 text-[11px] text-neutral-200 text-center lg:px-6 xl:px-8">
          Orijinal iPhone cihazlar, 18 aya kadar vade farksız taksit imkanı.
          Detaylı bilgi için WhatsApp’tan yazabilirsiniz.
        </div>
      </div>
    </header>
  );
}


