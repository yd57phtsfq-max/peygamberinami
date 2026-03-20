import type { InstallmentOption } from "@/data/products";

type Props = {
  installments: InstallmentOption[];
};

export function InstallmentTable({ installments }: Props) {
  return (
    <div className="rounded-2xl border border-white/5 bg-neutral-900/70 p-3 space-y-2 text-xs">
      <div className="flex items-center justify-between text-[11px] text-neutral-400">
        <span>Taksit sayısı</span>
        <span>Aylık ödeme</span>
      </div>
      <div className="space-y-1.5">
        {installments.map((opt) => (
          <div
            key={opt.months}
            className="flex items-center justify-between rounded-xl bg-neutral-900 px-3 py-1.5"
          >
            <span>{opt.months} ay</span>
            <span className="font-semibold text-amber-300">
              {opt.monthly.toLocaleString("tr-TR")} TL / ay
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}




