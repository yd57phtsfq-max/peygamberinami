import Image from "next/image";
import { buildWhatsappUrl } from "@/lib/whatsapp";

export function StoreSection() {
  const whatsappUrl = buildWhatsappUrl(
    "Merhaba, Kıbrıs'tayım. Elden almak istiyorum, mağaza konumunu iletebilir misiniz?"
  );

  return (
    <section className="mx-auto w-full max-w-6xl px-4 lg:px-6 xl:px-8 mt-6">
      <div className="flex flex-col gap-3 rounded-3xl border border-white/5 bg-neutral-900/80 p-3 shadow-xl shadow-black/50 md:flex-row md:items-center md:p-4">
        <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-black/60 md:h-32 md:w-48">
          <Image
            src="/magaza-konum-20260320.png"
            alt="Sevil İletişim mağaza görüntüsü"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 320px"
            priority
            unoptimized
          />
          <div className="absolute left-2 top-2 inline-flex items-center rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-amber-300 backdrop-blur">
            Mağaza Konumu
          </div>
        </div>

        <div className="flex-1 space-y-2 text-[11px] text-neutral-100 md:text-xs">
          <p className="text-xs font-semibold text-neutral-50 md:text-sm">
            Mağazadan elden teslim almak isterseniz, konum ve adres
            bilgilerimizi WhatsApp üzerinden anında iletebiliriz.
          </p>
          <p className="font-semibold text-amber-200">
            Gazeteci Kemal Aşık Caddesi, Kıbrıs Lefkoşa 99010
          </p>

          <div className="pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-amber-500 px-4 py-1.5 text-xs font-semibold text-neutral-950 shadow-lg shadow-amber-500/40 transition hover:bg-amber-400 md:px-5 md:py-2 md:text-sm"
            >
              Tam Konum Alın
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


