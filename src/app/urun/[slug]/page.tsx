import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductPricingSection } from "@/components/ProductPricingSection";

type Props = {
  params: Promise<{ slug: string }>;
};

function getBrandLabel(brand: string) {
  if (brand === "apple") return "iPhone";
  if (brand === "samsung") return "Samsung";
  return "Xiaomi";
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Ürün bulunamadı" };
  const brandLabel = getBrandLabel(product.brand);
  const monthly18 = Math.round(product.basePrice / 18);
  const title = `${product.name} | 12/18 Ay Vade Farksız - ${brandLabel}`;
  const description =
    product.shortDescription +
    ` 12 veya 18 ay vade farksız taksit, ${monthly18.toLocaleString("tr-TR")} TL/ay (18 ay).`;
  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return notFound();
  }

  const brandLabel = getBrandLabel(product.brand);

  return (
    <div className="flex min-h-screen flex-col bg-neutral-950">
      <Header />
      <main className="flex-1 pb-24">
        <section className="mx-auto w-full max-w-6xl px-4 pt-3 space-y-4 md:space-y-6 lg:px-6 xl:px-8">
          {/* Geri linki */}
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-neutral-200 transition"
          >
            ← Tüm ürünlere dön
          </Link>

          {/* Ürün başlığı (mobil ve PC için ortak, üstte) */}
          <div className="space-y-1.5">
            <p className="text-[11px] text-neutral-400 uppercase tracking-wide">
              {brandLabel}
            </p>
            <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-50">
              {product.name}
            </h1>
            {product.shortDescription && (
              <p className="text-sm text-neutral-400">
                {product.shortDescription}
              </p>
            )}
            {product.badge && (
              <span className="inline-flex rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                {product.badge}
              </span>
            )}
          </div>

          {/* Ürün içerik alanı (mobilde tek sütun, PC'de iki sütun) */}
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-start md:gap-8">
            {/* Sol: Ürün görseli + cihaz bilgisi */}
            <div className="space-y-4">
              {/* Ürün görseli */}
              {product.image && (
                <div className="rounded-2xl overflow-hidden border border-white/5 bg-neutral-900/70 shadow-xl shadow-black/40">
                  <div className="relative aspect-[3/4] w-full max-w-sm mx-auto bg-white md:max-w-none">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>
              )}

              {/* Cihazlar hakkında bilgi */}
              <section className="space-y-2 text-xs text-neutral-300">
                <h2 className="text-sm font-semibold text-neutral-50">
                  Cihazlar Hakkında Bilgi
                </h2>
                <ul className="space-y-1.5">
                  <li>
                    • Tüm cihazlarımız TR yurtiçi kayıtlıdır. Kapanma riski yoktur.
                  </li>
                  <li>
                    • Tüm cihazlarımız 0, jelatinli kapalı kutudur. 2. el cihaz
                    satışımız yoktur.
                  </li>
                  <li>
                    • Tüm cihazlarımız Apple Care Türkiye 2 yıl garantilidir, garanti
                    siz cihazı açıp kurulumu yaptığınız andan itibaren başlar.
                  </li>
                </ul>
              </section>
            </div>

            {/* Sağ: kapasite seçimi, fiyat ve bilgi linkleri */}
            <div className="space-y-4 md:space-y-5">
              {/* Fiyat & taksit + WhatsApp */}
              <ProductPricingSection product={product} />

              {/* Bilgi butonları */}
              <section className="space-y-2 text-xs">
                {/* En belirgin güven butonu */}
                <Link
                  href="/surec-nasil-isliyor"
                  className="w-full inline-flex items-center justify-between rounded-full border border-emerald-500 bg-emerald-500 px-4 py-3 text-left text-[12px] font-semibold text-neutral-950 shadow-lg shadow-emerald-500/40 transition-all hover:bg-emerald-400 active:scale-[0.99] md:text-sm"
                >
                  <span>Nasıl Güvenebilirim?</span>
                  <span className="flex items-center gap-1 text-[11px] text-emerald-950/90">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-900" />
                    Detayı gör
                  </span>
                </Link>

                {/* Diğer bilgi linkleri */}
                <div className="space-y-1.5">
                  <Link
                    href="/surec-nasil-isliyor"
                    className="w-full inline-flex items-center justify-between rounded-full border border-white/10 bg-neutral-900/70 px-4 py-2.5 text-left text-[11px] font-medium text-neutral-100 transition-all hover:border-emerald-400/60 hover:bg-emerald-500/10 active:scale-[0.99]"
                  >
                    <span>Süreç Nasıl İşliyor?</span>
                    <span className="flex items-center gap-1 text-[10px] text-neutral-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Detayı gör
                    </span>
                  </Link>

                  <Link
                    href="/sozlesme-ornegi"
                    className="w-full inline-flex items-center justify-between rounded-full border border-white/10 bg-neutral-900/70 px-4 py-2.5 text-left text-[11px] font-medium text-neutral-100 transition-all hover:border-emerald-400/60 hover:bg-emerald-500/10 active:scale-[0.99]"
                  >
                    <span>Sözleşme Örneği</span>
                    <span className="flex items-center gap-1 text-[10px] text-neutral-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Detayı gör
                    </span>
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
