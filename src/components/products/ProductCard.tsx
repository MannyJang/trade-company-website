import { ArrowRight } from "lucide-react";
import { ProductVisual } from "@/components/products/ProductVisual";
import type { Product } from "@/types";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <ProductVisual title={product.category} accent={product.accent} />
      <div className="p-6">
        <p className="text-sm font-medium text-emerald-700">{product.category}</p>
        <h3 className="mt-2 text-xl font-semibold text-slate-950">{product.name}</h3>
        <p className="mt-3 leading-7 text-slate-600">{product.description}</p>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
          规格参数
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {product.specs.map((spec) => (
            <span
              key={spec}
              className="rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
            >
              {spec}
            </span>
          ))}
        </div>
        <a
          href="/contact"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-950 transition group-hover:text-emerald-700"
        >
          产品详情
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
