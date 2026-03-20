import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToProductButton } from "@/components/BackToProductButton";
import { buildWhatsappUrl } from "@/lib/whatsapp";

export const metadata = {
  title: "Süreç Nasıl İşliyor? | Sevil İletişim",
  description:
    "Sevil İletişim üzerinden iPhone alırken taksit, ödeme, sipariş ve teslimat süreci hakkında detaylı bilgilendirme.",
};

export default function SurecNasilIsliyorPage() {
  const whatsappUrl = buildWhatsappUrl(
    "Merhaba, taksitlendirme ve sipariş süreciniz hakkında detaylı bilgi almak istiyorum."
  );

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-neutral-950 via-neutral-950 to-black">
      <Header />
      <main className="flex-1 pb-10 pt-4">
        <section className="mx-auto w-full max-w-6xl px-4 lg:px-6 xl:px-8 space-y-5 md:space-y-6">
          {/* Hero */}
          <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 via-neutral-900 to-amber-900/40 p-5 md:p-7">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="relative flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-amber-300">
                  Adım adım güvenli süreç
                </p>
                <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-50">
                  iPhone&apos;u nasıl 18 aya kadar taksitle alıyorsunuz?
                </h1>
                <p className="max-w-xl text-xs md:text-sm text-neutral-300">
                  Aşağıda, ilk mesajı attığınız andan cihazı teslim alana kadar
                  geçen süreci net ve anlaşılır şekilde özetledik. Önemli
                  noktaları özellikle vurguladık.
                </p>
              </div>
              <div className="mt-2 flex items-center justify-end md:mt-0">
                <div className="rounded-2xl border border-amber-500/40 bg-black/40 px-4 py-3 text-[11px] md:text-xs text-amber-50 shadow-lg shadow-amber-500/20">
                  <p className="font-semibold text-amber-300">
                    3 temel adım:
                  </p>
                  <ul className="mt-1 space-y-0.5 text-amber-50/90">
                    <li>• Peşinat ve dijital senet</li>
                    <li>• Her ay düzenli havale</li>
                    <li>• Kargo ve teslimat</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Gövde metinleri */}
          <article className="space-y-4 text-[11px] md:text-xs text-neutral-300">
            <section className="rounded-2xl border border-white/5 bg-neutral-900/80 p-4 md:p-5 space-y-3 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-neutral-50 md:text-base">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-[11px] font-semibold text-amber-300">
                    1
                  </span>
                  Taksitlendirme süreci nasıl işliyor?
                </h2>
                <span className="hidden text-[10px] uppercase tracking-[0.18em] text-amber-300/80 md:flex">
                  Ödeme planı
                </span>
              </div>
              <p>
                Taksitlendirme sürecimizde, ödemelerinizi her ay düzenli olarak
                banka hesabımıza havale şeklinde yapıyorsunuz. Ödeme
                süreçlerinde sizden ek bir kredi kartı, senet imzası veya
                fiziki sözleşme talep etmiyoruz. Süreç boyunca tüm adımlar size
                açık ve anlaşılır şekilde aktarılıyor.
              </p>
              <div className="mt-2 grid gap-2 md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)]">
                <p>
                  Taksitlerinizin zamanında ve eksiksiz ödenmesi çok önemlidir. Eğer
                  taksit ödemeleri yapılmaz veya aksatılırsa, satın aldığınız
                  telefonun IMEI numarasını belirterek adınıza icra takibi dahil
                  olmak üzere tüm yasal haklarımızı kullanma hakkına sahibiz.
                </p>
                <div className="rounded-xl border border-red-500/70 bg-gradient-to-r from-red-500/15 via-red-500/8 to-transparent px-3 py-2">
                  <p className="text-[11px] font-semibold text-red-300 md:text-xs">
                    ÖNEMLİ UYARI
                  </p>
                  <p className="mt-0.5 text-[10px] text-red-200 md:text-[11px]">
                    Ödemeler aksatılırsa, IMEI üzerinden yasal haklarımızı kullanma
                    hakkımız saklıdır. Lütfen taksitlerinizi düzenli ödeyin.
                  </p>
                </div>
              </div>
            </section>

            <section
              id="guven-seksiyonu"
              className="rounded-2xl border border-white/5 bg-neutral-900/80 p-4 md:p-5 space-y-3"
            >
              <h2 className="text-sm font-semibold text-neutral-50 md:text-base">
                Size nasıl güveniyoruz?
              </h2>
              <p className="text-neutral-200">
                Süreci karşılıklı güven ve resmiyet içinde yürütebilmek için
                bazı temel bilgilerinizi talep ediyoruz. Bunlar adınız soyadınız,
                telefon numaranız, açık adresiniz ve iletişim numaranızdır. Ayrıca
                yaptığınız havalenin dekontunda, açıklama kısmına TC kimlik
                numaranızı eklemenizi istiyoruz.
              </p>
              <p className="text-neutral-300">
                Bu bilgiler, dijital senet ve kayıt süreçlerinde resmi olarak
                kullanılır ve güvenli bir ticaret süreci oluşturmak için
                gereklidir. Dijital senetleriniz sistemde kayıt altına alınır ve
                yasal geçerliliğe sahiptir.
              </p>
              <div className="mt-1 grid gap-2 text-[10px] text-neutral-200/90 md:grid-cols-3 md:text-[11px]">
                <div className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
                  <p className="text-[10px] font-semibold text-neutral-100">
                    Neden bilgileriniz istenir?
                  </p>
                  <p className="mt-0.5">
                    Fatura, kargo ve dijital senet işlemlerinin yasal geçerliliği
                    için zorunludur.
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
                  <p className="text-[10px] font-semibold text-neutral-100">
                    Ne için kullanılmaz?
                  </p>
                  <p className="mt-0.5">
                    Kredi başvurusu, ek ürün satışı gibi farklı amaçlar için
                    kesinlikle kullanılmaz.
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-black/30 px-3 py-2">
                  <p className="text-[10px] font-semibold text-neutral-100">
                    Dijital kayıt
                  </p>
                  <p className="mt-0.5">
                    Tüm senetler ve dekontlar sistemde dijital olarak saklanır.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href="/nasil-guvenebilirim"
                  className="inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-5 py-2.5 text-xs font-semibold text-neutral-950 shadow-lg shadow-amber-500/30 transition hover:bg-amber-400 md:text-sm"
                >
                  Nasıl Güvenebilirim?
                </Link>
              </div>
            </section>

            <section className="rounded-2xl border border-white/5 bg-neutral-900/80 p-4 md:p-5 space-y-3">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-neutral-50 md:text-base">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-[11px] font-semibold text-amber-300">
                  2
                </span>
                Peşinat ve dijital senet
              </h2>
              <p className="text-neutral-200">
                Sizden talep edilen 5.000 ₺ peşinat, dijital senet ve taksit
                sürecinizin resmi olarak başlaması için bir kanıt niteliği
                taşır. Peşinat ödemeniz onaylandıktan sonra adınıza resmi fatura
                kesilir ve taksitlendirme süreci başlatılır.
              </p>
              <p>
                Tüm bu süreç dijital ortamda, resmi ve kayıtlı bir şekilde
                işler. Böylece hem sizin hem de bizim tarafımız için güvenli ve
                takip edilebilir bir yapı oluşur.
              </p>
              <div className="pt-1">
                <Link
                  href="/sozlesme-ornegi"
                  className="inline-flex w-full items-center justify-center rounded-full bg-amber-500 px-5 py-2.5 text-xs font-semibold text-neutral-950 shadow-lg shadow-amber-500/30 transition hover:bg-amber-400 md:text-sm"
                >
                  Dijital sözleşme örneğini inceleyin
                </Link>
              </div>
            </section>

            <section className="rounded-2xl border border-white/5 bg-neutral-900/80 p-4 md:p-5 space-y-3">
              <h2 className="text-sm font-semibold text-neutral-50 md:text-base">
                Taksit ödemeleri nasıl yapılıyor?
              </h2>
              <p className="text-neutral-200">
                Taksit ödemeleriniz, belirlediğimiz taksit gününde her ay banka
                hesabımıza havale şeklinde yapılır. Ödeme günü geldiğinde, size
                SMS ile IBAN bilgilerimiz ve o aya ait taksit tutarı
                iletilir. Böylece her ay ne kadar ve hangi hesaba ödeme
                yapacağınızı net bir şekilde bilirsiniz.
              </p>
              <p className="text-neutral-200 font-semibold">
                Tüm taksitlerin zamanında ve eksiksiz ödenmesi zorunludur.
              </p>
              <p>
                Tüm taksitlerin zamanında yatırılması hem cihazın sizde kalması
                hem de hukuki sorun yaşanmaması açısından kritik öneme sahiptir.
              </p>
            </section>

            <section className="rounded-2xl border border-white/5 bg-neutral-900/80 p-4 md:p-5 space-y-3">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-neutral-50 md:text-base">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-[11px] font-semibold text-amber-300">
                  3
                </span>
                Sipariş süreci nasıl ilerliyor?
              </h2>
              <p className="text-neutral-200 font-medium">
                1. Bilgilerinizin alınması
              </p>
              <p>
                Siparişinizi oluşturabilmemiz için öncelikle ad-soyad, telefon
                numarası ve açık adres bilgilerinizi talep ediyoruz. Bu
                bilgiler, fatura kesimi ve kargo süreci için zorunludur.
              </p>
              <p className="mt-2 text-neutral-200 font-medium">
                2. IBAN ve peşinat ödemesi
              </p>
              <p>
                Bilgileriniz alındıktan sonra, muhasebe departmanımıza ait IBAN
                bilgisi tarafınıza iletilir. Siparişinizin onaylanabilmesi için
                5.000 ₺ peşinat ödemeniz gerekmektedir. Havale açıklama kısmına
                TC kimlik numaranızı yazmanız, fatura kesimi ve kayıt için tek
                seferlik olarak istenir.
              </p>
              <p className="mt-2 text-neutral-200 font-medium">
                3. Fatura ve taksitlendirme
              </p>
              <p>
                Peşinat ödemeniz onaylandıktan hemen sonra adınıza resmi fatura
                kesilir ve kalan tutar 18 ay boyunca eşit taksitler halinde
                ödenmek üzere planlanır. Taksitler her ay belirtilen IBAN
                hesabına havale yoluyla yatırılır.
              </p>
              <p className="mt-2 text-neutral-200 font-medium">
                4. Kargo ve teslimat
              </p>
              <p>
                Faturanız kesildikten sonra ürününüz kargoya teslim edilir.
                Genellikle 3–4 iş günü içerisinde belirttiğiniz adrese
                ulaştırılır. Sürecin her aşamasında, sipariş ve kargo durumunuz
                hakkında size bilgi verilir.
              </p>
            </section>
          </article>

          <div className="space-y-3 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-600/20 via-amber-500/15 to-transparent p-4 shadow-[0_18px_45px_-28px_rgba(16,185,129,0.8)] md:p-5">
            <h2 className="text-sm font-semibold text-amber-200 md:text-base">
              Aklınıza takılan bir nokta mı var?
            </h2>
            <p className="text-[11px] text-amber-50/90 md:text-xs">
              Taksitlendirme, sözleşme, hukuki süreç veya teslimatla ilgili merak
              ettiğiniz her şeyi WhatsApp üzerinden sorabilirsiniz. Size süreci
              baştan sona, hiçbir detayı atlamadan anlatalım.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-5 py-1.5 text-xs font-semibold text-neutral-950 shadow-lg shadow-amber-500/40 transition hover:bg-amber-400 md:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-amber-900 shadow-[0_0_0_4px_rgba(6,95,70,0.7)]" />
              WhatsApp&apos;tan anında sor
            </a>
          </div>

          <div className="space-y-2.5 rounded-2xl border border-white/10 bg-black/30 p-4 md:p-5 text-[11px] md:text-xs">
            <p className="text-[11px] font-medium text-neutral-200 md:text-xs">
              Ürün sayfasına veya tüm ürünlere geri dönmek isterseniz:
            </p>
            <div className="flex flex-col gap-2 md:flex-row">
              <div className="md:w-1/2">
                <BackToProductButton />
              </div>
              <div className="md:w-1/2">
                <Link
                  href="/#tum-urunler"
                  className="inline-flex w-full items-center justify-center rounded-full bg-neutral-100/95 px-4 py-1.5 font-semibold text-neutral-900 shadow-sm hover:bg-white transition"
                >
                  Tüm ürünleri gör
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}



