import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ProductList } from "@/components/ProductList";
import { StoreSection } from "@/components/StoreSection";
import { BrandFilterSection } from "@/components/BrandFilterSection";
import { Advantages } from "@/components/Advantages";
import { FaqMiniSection } from "@/components/FaqMiniSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pb-6 pt-1">
        {/* Üst bilgilendirme bannerı */}
        <section className="mx-auto w-full max-w-6xl px-4 pt-4 lg:px-6 xl:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-amber-500/40 bg-gradient-to-r from-amber-600/25 via-amber-500/20 to-amber-400/15 p-4 md:p-6 shadow-[0_18px_45px_-28px_rgba(16,185,129,0.8)]">
            <div className="absolute -left-16 top-0 h-40 w-40 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="absolute -right-24 bottom-0 h-44 w-44 rounded-full bg-amber-300/10 blur-3xl" />

            <div className="relative flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="space-y-1.5 md:space-y-2">
                <p className="inline-flex items-center gap-1 rounded-full border border-amber-300/60 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-amber-100">
                  18 aya kadar vade farksız
                </p>
                <h1 className="text-base font-semibold tracking-tight text-amber-50 md:text-xl">
                  Orijinal iPhone cihazlar, 18 aya kadar vade farksız taksitle,
                  81 ile kargo imkanıyla kapınızda.
                </h1>
                <p className="max-w-xl text-[11px] text-amber-50/90 md:text-xs">
                  Tüm süreç WhatsApp üzerinden, adım adım ve şeffaf şekilde
                  ilerler. Cihazınızın IMEI&apos;si, faturası ve kargo süreci size
                  net olarak iletilir.
                </p>
              </div>
              <div className="mt-2 flex items-center md:mt-0">
                <div className="rounded-2xl border border-amber-200/60 bg-black/40 px-4 py-3 text-[11px] text-amber-50 md:text-xs">
                  <p className="font-semibold text-amber-200">
                    Kısaca bilmeniz gerekenler:
                  </p>
                  <ul className="mt-1.5 space-y-0.5 text-amber-50/90">
                    <li>• 18 aya kadar vade farksız ödeme</li>
                    <li>• 81 ile güvenli kargo</li>
                    <li>• Her adımda WhatsApp üzerinden destek</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Hero />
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

