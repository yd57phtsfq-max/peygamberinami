import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import { WhatsappButton } from "@/components/WhatsappButton";

type Props = {
  product: Product;
  emphasis?: "normal" | "large";
};

export function ProductCard({ product, emphasis = "normal" }: Props) {
  const mainInstallment = product.installments.at(-1);
  const padding = emphasis === "large" ? "p-5" : "p-4";
  const titleSize = emphasis === "large" ? "text-base" : "text-sm";
  const descSize = emphasis === "large" ? "text-sm" : "text-xs";

  return (
    <article
      className={`rounded-2xl border border-white/5 bg-neutral-900/60 ${padding} space-y-3 shadow-lg shadow-black/40`}
    >
      {product.badge && (
        <span className="inline-flex rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-300">
          {product.badge}
        </span>
      )}

      {product.image && (
        <div className="relative w-full overflow-hidden rounded-2xl bg-white">
          <div className="relative mx-auto aspect-[3/4] w-28 sm:w-32">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="128px"
              className="object-contain"
            />
          </div>
        </div>
      )}

      <div className="space-y-1">
        <h3 className={`${titleSize} font-semibold`}>{product.name}</h3>
        <p className={`${descSize} text-neutral-300`}>
          {product.shortDescription}
        </p>
      </div>

      <div className="flex items-end justify-between text-sm">
        <div>
          <div className="text-xs text-neutral-300">Peşin fiyat</div>
          <div className="font-semibold">
            {product.basePrice.toLocaleString("tr-TR")} TL
          </div>
          {product.downPayment && (
            <div className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              <span>Peşinat</span>
              <span>{product.downPayment.toLocaleString("tr-TR")} TL</span>
            </div>
          )}
        </div>
        {mainInstallment && (
          <div className="text-right">
            <div className="text-xs text-neutral-400">
              {mainInstallment.months} aya kadar
            </div>
            <div className="font-semibold text-amber-300">
              {mainInstallment.monthly.toLocaleString("tr-TR")} TL / ay
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2 pt-2">
        <Link
          href={`/urun/${product.slug}`}
          className="flex-1 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-center hover:bg-white/5 transition"
        >
          Detaya Git
        </Link>
        <div className="flex-1">
          <WhatsappButton
            message={product.whatsappMessageTemplate}
            label="WhatsApp"
            variant="primary"
            fullWidth
          />
        </div>
      </div>
    </article>
  );
}


