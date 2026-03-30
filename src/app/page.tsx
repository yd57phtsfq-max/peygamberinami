import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductList } from "@/components/ProductList";
import { StoreSection } from "@/components/StoreSection";
import { BrandFilterSection } from "@/components/BrandFilterSection";
import { Advantages } from "@/components/Advantages";
import { FaqMiniSection } from "@/components/FaqMiniSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070a14]">
      <Header />
      <main className="flex-1 pb-10 pt-4">
        <section className="mx-auto w-full max-w-6xl px-4 lg:px-6 xl:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1f2937] p-5 shadow-2xl shadow-cyan-900/30 md:p-7">
            <div className="absolute -left-20 top-0 h-44 w-44 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="absolute -right-20 bottom-0 h-44 w-44 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative grid gap-5 md:grid-cols-[1.4fr_1fr] md:items-end">
              <div className="space-y-3">
                <p className="inline-flex rounded-full border border-cyan-300/40 bg-cyan-900/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100">
                  LEVENT GSM • Lefkoşa
                </p>
                <h1 className="max-w-2xl text-xl font-semibold leading-tight tracking-tight text-white md:text-3xl">
                  Premium telefonları guvenli surec ve hizli teslimat ile alin.
                </h1>
                <p className="max-w-2xl text-xs text-slate-200 md:text-sm">
                  Taksit, teslimat ve belge surecinin tamami seffaf sekilde
                  ilerler. Tum asamalarda WhatsApp uzerinden birebir destek
                  alirsiniz.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-200 backdrop-blur">
                <p className="font-semibold text-cyan-200">
                  Neden LEVENT GSM?
                </p>
                <ul className="mt-2 space-y-1.5">
                  <li>- Onayli urun, belgeli satis</li>
                  <li>- Esnek odeme ve taksit secenekleri</li>
                  <li>- WhatsApp uzerinden hizli iletisim</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-6 w-full max-w-6xl px-4 lg:px-6 xl:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-300/30 bg-gradient-to-r from-emerald-400/15 via-emerald-300/10 to-transparent p-6 md:p-8">
            <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-emerald-300/20 blur-3xl" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-200">
              Guven en onemli konu
            </p>
            <h2 className="mt-2 max-w-3xl text-2xl font-semibold leading-tight text-white md:text-4xl">
              Nasil Guvenebilirim?
            </h2>
            <p className="mt-3 max-w-3xl text-xs text-slate-200 md:text-sm">
              Bu sorunun cevabini her asamada net veriyoruz: belgeli islem,
              takip edilebilir teslimat, acik iletisim ve gercek musteri
              geri bildirimleri.
            </p>
            <Link
              href="/nasil-guvenebilirim"
              className="mt-5 inline-flex items-center rounded-full bg-emerald-300 px-5 py-2 text-xs font-semibold text-emerald-950 transition hover:bg-emerald-200 md:text-sm"
            >
              Guven surecini detayli incele
            </Link>
          </div>
        </section>

        <ProductList />
        <StoreSection />
        <BrandFilterSection />
        <Advantages />
        <FaqMiniSection />
      </main>
      <Footer />
    </div>
  );
}

