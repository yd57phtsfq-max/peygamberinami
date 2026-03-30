import Image from "next/image";
import { buildWhatsappUrl } from "@/lib/whatsapp";

export function StoreSection() {
  const whatsappUrl = buildWhatsappUrl(
    "Merhaba, LEVENT GSM magaza konumu ve elden teslim sureci hakkinda bilgi alabilir miyim?"
  );

  return (
    <section className="mx-auto mt-6 w-full max-w-6xl px-4 lg:px-6 xl:px-8">
      <div className="flex flex-col gap-3 rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-3 shadow-xl shadow-black/50 md:flex-row md:items-center md:p-4">
        <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-black/60 md:h-36 md:w-56">
          <Image
            src="/magaza-konumu.png"
            alt="LEVENT GSM magaza konumu"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 320px"
            priority
            unoptimized
          />
          <div className="absolute left-2 top-2 inline-flex items-center rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-cyan-200 backdrop-blur">
            Magaza Konumu
          </div>
        </div>

        <div className="flex-1 space-y-2 text-[11px] text-neutral-100 md:text-xs">
          <p className="text-xs font-semibold text-neutral-50 md:text-sm">
            Magazadan elden teslim almak isterseniz, konum ve adres
            detaylarini WhatsApp uzerinden hemen iletebiliriz.
          </p>
          <p className="font-semibold text-cyan-200">
            Ermetas Karsisi, Sehit Mustafa A. Ruso Caddesi, Levent GSM
            Kibris/Lefkosa
          </p>

          <div className="pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-cyan-300 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-200 md:px-5 md:py-2 md:text-sm"
            >
              Tam Konum Al
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


