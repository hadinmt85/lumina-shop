"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { products, type Product } from "@/data/site";

const filters = ["همه", "مشابه", "هم‌برند", "تخفیف‌دار", "پرفروش"] as const;
type Filter = (typeof filters)[number];

export function ProductSuggestions({ product }: { product: Product }) {
  const [active, setActive] = useState<Filter>("همه");

  const list = useMemo(() => {
    const base = products.filter((p) => p.slug !== product.slug);
    const related = base.filter((p) => p.root === product.root || p.brand === product.brand);
    let out: Product[];
    switch (active) {
      case "مشابه":
        out = related.filter((p) => p.root === product.root);
        break;
      case "هم‌برند":
        out = base.filter((p) => p.brand === product.brand);
        break;
      case "تخفیف‌دار":
        out = related.filter((p) => p.oldPrice);
        break;
      case "پرفروش":
        out = related.filter((p) => p.bestseller);
        break;
      default:
        out = related;
    }
    if (out.length < 2) out = related.length >= 2 ? related : base;
    return out.slice(0, 10);
  }, [active, product]);

  return (
    <section className="mt-8">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-[16px] font-bold text-ink sm:text-lg">پیشنهادات</h2>
          <p className="mt-0.5 text-[10.5px] text-subtle">محصولات مرتبط با انتخاب شما</p>
        </div>
      </div>

      <div className="no-scrollbar mb-3 flex gap-1.5 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] transition ${
              active === f
                ? "bg-strong text-white shadow-sm"
                : "border border-line bg-surface text-muted hover:border-brand/50 hover:text-strong"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  );
}
