"use client";

import Image from "next/image";
import Link from "next/link";
import { buildWhatsappUrl } from "@/lib/whatsapp";

export function Header() {
  const url = buildWhatsappUrl(
    "Merhaba, LEVENT GSM urunleri ve odeme secenekleri hakkinda bilgi almak istiyorum."
  );

  return (
    <header className="sticky top-0 z-30 border-b border-cyan-300/15 bg-[#070a14]/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-2.5 lg:px-6 xl:px-8">
        <Link href="/" className="flex items-center gap-2 text-neutral-50">
          <span className="relative h-9 w-9 overflow-hidden rounded-full border border-cyan-200/30 bg-slate-900">
            <Image
              src="/leventgsm-logo.jpg"
              alt="LEVENT GSM logo"
              fill
              className="object-cover"
              sizes="36px"
              priority
            />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">
              LEVENT GSM
            </div>
            <div className="text-[10px] text-slate-400">
              Premium telefon satisi
            </div>
          </div>
        </Link>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-3 py-1.5 text-[11px] font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-200 md:px-4 md:py-2 md:text-xs"
        >
          <span className="hidden md:inline">WhatsApp&apos;tan sor</span>
          <span className="md:hidden">WhatsApp</span>
        </a>
      </div>

      <div className="border-t border-b border-cyan-300/20 bg-cyan-500/10">
        <div className="mx-auto w-full max-w-6xl px-4 py-1.5 text-center text-[11px] text-cyan-100 lg:px-6 xl:px-8">
          LEVENT GSM: Guvenilir premium cihazlar, hizli bilgilendirme ve
          seffaf satis sureci.
        </div>
      </div>
    </header>
  );
}


