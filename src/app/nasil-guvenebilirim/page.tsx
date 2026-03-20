import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { buildWhatsappUrl } from "@/lib/whatsapp";

export const metadata = {
  title: "Nasıl Güvenebilirim? | Sevil İletişim",
  description:
    "Sevil İletişim olarak yüzlerce teslimat, şeffaf süreç, dijital senet ve sosyal kanıtlarla güveninizi nasıl sağladığımızı detaylıca anlatıyoruz.",
};

export default function NasilGuvenebilirimPage() {
  const whatsappUrl = buildWhatsappUrl(
    "Merhaba, Sevil İletişim üzerinden yapacağım telefon alışverişi ile ilgili güven süreciniz hakkında detaylı bilgi almak istiyorum."
  );

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-neutral-950 via-neutral-950 to-black">
      <Header />
      <main className="flex-1 pb-10 pt-4">
        <section className="mx-auto w-full max-w-6xl px-4 lg:px-6 xl:px-8 space-y-5 md:space-y-6">
          {/* Hero */}
          <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 via-neutral-900 to-amber-900/40 p-5 md:p-7">
            <div className="absolute -left-16 top-0 h-40 w-40 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="absolute -right-24 bottom-0 h-44 w-44 rounded-full bg-amber-400/5 blur-3xl" />

            <div className="relative space-y-3">
              <p className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-amber-300">
                Güven önce gelir
              </p>
              <h1 className="text-xl md:text-2xl font-semibold tracking-tight text-neutral-50">
                İlk defa uzaktan telefon almak tedirgin edebilir, biliyoruz.
              </h1>
              <p className="max-w-2xl text-xs md:text-sm text-neutral-300">
                Biz de bu işi kurarken insanların güvenini kazanmanın ne kadar
                zor olduğunu gördük. Bu yüzden bugün, attığımız her adımı
                şeffaf, kayıtlı ve takip edilebilir şekilde yürütüyoruz. Aşağıda
                size nasıl güven verebildiğimizi tek tek anlattık.
              </p>
            </div>
          </div>

          {/* İçerik */}
          <article className="space-y-4 text-[11px] md:text-xs text-neutral-300">
            {/* Şeffaflık ve süreç */}
            <section className="rounded-2xl border border-white/5 bg-neutral-900/80 p-4 md:p-5 space-y-3">
              <h2 className="text-sm md:text-base font-semibold text-neutral-50">
                Neden bu kadar şeffafız?
              </h2>
              <p>
                İlk defa uzaktan telefon almak herkesi tedirgin edebilir. Ürünü
                elinizde görmeden ödeme yapmak, doğal olarak soru işaretleri
                doğurur. Biz bu işi kurarken insanların güvenini kazanmanın ne
                kadar zor olduğunu bizzat yaşadık.
              </p>
              <p>
                Bugün geldiğimiz noktada tüm süreci baştan sona şeffaf
                yürütüyoruz. Verdiğimiz her sözün arkasında durmak ve her
                müşterimizin içini rahatlatmak, bu işin en önemli kısmı.
              </p>
            </section>

            {/* IMEI, fatura ve kargo kanıtları */}
            <section className="rounded-2xl border border-amber-500/25 bg-neutral-900/85 p-4 md:p-5 space-y-3">
              <h2 className="text-sm md:text-base font-semibold text-neutral-50">
                Cihaz, fatura ve kargo sürecini nasıl ispatlıyoruz?
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-amber-300 md:text-xs">
                    IMEI ve fatura bilgileri
                  </p>
                  <p>
                    Cihazınızın IMEI bilgilerini ve faturalarınızı size açıkça
                    iletiyoruz. Böylece satın aldığınız ürünün size ait olduğunu
                    ve resmi olarak kayıt altına alındığını net şekilde
                    görüyorsunuz.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold text-amber-300 md:text-xs">
                    Kargodan video ve görseller
                  </p>
                  <p>
                    Ürün kargoya verilirken hazırlama sürecinden kargo teslimine
                    kadar videolar ve görseller paylaşarak süreci belgeliyoruz.
                    Cihazınızın gerçekten size özel hazırlanıp gönderildiğini
                    gözünüzle görüyorsunuz.
                  </p>
                </div>
              </div>
            </section>

            {/* Sosyal kanıt / teslimatlar */}
            <section className="rounded-2xl border border-white/5 bg-neutral-900/80 p-4 md:p-5 space-y-3">
              <h2 className="text-sm md:text-base font-semibold text-neutral-50">
                Yüzlerce teslimat, onlarca gerçek yorum
              </h2>
              <p>
                Bugüne kadar yüzlerce müşterimize cihaz gönderdik. Sayfamızda
                onlarca teslimat videosu, yüzleri görünen kullanıcılar, etiketli
                Instagram profilleriyle birlikte paylaşıldı. Bu kişilerle
                doğrudan iletişime geçip dilediğiniz gibi teyit alabilirsiniz.
              </p>
              <p>
                Yorumlarda yüzlerce kişi memnuniyetini yazdı, bazı gönderilerimiz
                altında aynı anda onlarca teşekkür mesajı birikti. Çünkü biz
                sadece telefon satmıyoruz; verdiğimiz sözün arkasında duruyor,
                her müşterimizi sürecin başından sonuna kadar yalnız
                bırakmıyoruz.
              </p>
              <div className="mt-1 rounded-2xl border border-amber-500/30 bg-amber-500/5 px-3 py-2.5 text-[11px] md:text-xs text-amber-50">
                <p className="font-semibold text-amber-300">
                  Sosyal kanıt sizin için önemliyse:
                </p>
                <p className="mt-0.5 text-amber-50/90">
                  Güvence amaçlı paylaşımlarımız, teslimat videolarımız ve
                  müşterilerimizin etiketli yorumları Instagram profilimizde
                  yer alıyor. Dilerseniz oradaki müşterilerimize bizzat
                  ulaşıp, süreci doğrudan onlardan dinleyebilirsiniz.
                </p>
              </div>
            </section>

            {/* Dijital senet ve yasal çerçeve */}
            <section className="rounded-2xl border border-white/5 bg-neutral-900/80 p-4 md:p-5 space-y-3">
              <h2 className="text-sm md:text-base font-semibold text-neutral-50">
                Her satış yasal çerçevede, dijital senetle güvence altında
              </h2>
              <p>
                Tüm satışlarımız yasal çerçevede dijital senet ile güvence
                altına alınıyor. Yaptığınız ödemeler kayıt altında tutuluyor,
                taksitleriniz takip ediliyor ve cihazınız sistemli bir şekilde
                size ulaştırılıyor.
              </p>
              <p>
                Şu ana kadar cihazı kendisine ulaşmayan hiçbir müşterimiz
                olmadı. Sürecin her aşamasında kayıt, belge ve iletişim
                kanallarını açık tutarak olası soru işaretlerini en baştan
                ortadan kaldırıyoruz.
              </p>
            </section>

            {/* Son güven mesajı / davet */}
            <section className="rounded-2xl border border-white/5 bg-neutral-900/80 p-4 md:p-5 space-y-3">
              <h2 className="text-sm md:text-base font-semibold text-neutral-50">
                İçiniz hala rahat değilse?
              </h2>
              <p>
                Güvence için sadece dijital kanallara bağlı kalmıyoruz.
                Instagram profilimizde paylaştığımız teslimat ve yorumların
                yanı sıra, isterseniz oradaki müşterilerimize birebir ulaşıp
                sorularınızı yöneltebilirsiniz.
              </p>
              <p>
                Tüm bunlara rağmen içiniz rahat etmezse, her zaman yerimize
                davetlisiniz. Yüz yüze tanışmak, cihazları birlikte görmek ve
                süreci detaylıca konuşmak isterseniz kapımız size açık.
              </p>
            </section>
          </article>

          {/* WhatsApp CTA */}
          <div className="space-y-3 rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-600/20 via-amber-500/15 to-transparent p-4 shadow-[0_18px_45px_-28px_rgba(16,185,129,0.8)] md:p-5">
            <h2 className="text-sm font-semibold text-amber-200 md:text-base">
              Aklınıza takılan bir güven sorusu mu var?
            </h2>
            <p className="text-[11px] text-amber-50/90 md:text-xs">
              Süreç, senet, teslimat, Instagram referansları veya aklınıza
              gelen herhangi bir güven sorusunu WhatsApp üzerinden
              sorabilirsiniz. Size tüm detayları, belgeleriyle birlikte
              anlatalım.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-5 py-1.5 text-xs font-semibold text-neutral-950 shadow-lg shadow-amber-500/40 transition hover:bg-amber-400 md:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-amber-900 shadow-[0_0_0_4px_rgba(6,95,70,0.7)]" />
              WhatsApp&apos;tan güven sürecini sor
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}


