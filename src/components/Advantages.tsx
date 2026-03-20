const items = [
  {
    title: "18 aya kadar taksit",
    text: "Kredi kartınızla uzun vadeli, rahat ödemeler.",
  },
  {
    title: "Vade farksız",
    text: "Toplam ödemede ek vade farkı çıkmaz.",
  },
  {
    title: "WhatsApp destek",
    text: "Almadan önce tüm sorularınızı sorun.",
  },
  {
    title: "Hızlı süreç",
    text: "Kısa sürede onay ve teslim süreci.",
  },
];

export function Advantages() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 lg:px-6 xl:px-8 mt-6">
      <div className="rounded-2xl border border-white/5 bg-neutral-900/70 p-4 md:p-5 lg:p-6 space-y-3 md:space-y-4">
        <h2 className="text-sm md:text-base font-semibold text-neutral-50">
          Neden bizden alıyorsunuz?
        </h2>
        <div className="grid grid-cols-1 gap-3 text-xs text-neutral-300 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-amber-400" />
              <div>
                <div className="font-medium text-neutral-50 text-[13px] md:text-sm">
                  {item.title}
                </div>
                <div>{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}




