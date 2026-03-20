import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const featuredSlugs = [
  "iphone-17-pro-max-256gb",
  "iphone-17-pro-256gb",
  "iphone-16-pro-max-256gb",
  "iphone-15-pro-max-256gb",
  "iphone-14-pro-max-256gb",
];

export function ProductList() {
  const featured = products.filter((p) => featuredSlugs.includes(p.slug));

  return (
    <section className="mx-auto w-full max-w-6xl px-4 lg:px-6 xl:px-8 mt-4 space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-base md:text-lg font-semibold tracking-tight text-neutral-50">
          EN ÇOK TERCİH EDİLEN CİHAZLAR
        </h2>
        <p className="hidden text-[11px] text-neutral-400 md:block">
          Müşterilerimizin en çok beğendiği ve tercih ettiği modeller
        </p>
      </div>
      <div className="grid gap-3 md:gap-4 md:grid-cols-2 xl:grid-cols-3">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} emphasis="large" />
        ))}
      </div>
    </section>
  );
}



