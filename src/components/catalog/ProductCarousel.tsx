"use client";

import { useRef } from "react";
import { Icon } from "@/components/ui/Icons";
import { ProductCard } from "@/components/catalog/ProductCard";
import type { Product } from "@/data/site";

export function ProductCarousel({ products, trailing }: { products: Product[]; trailing?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function scroll(dir: number) {
    ref.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div
        ref={ref}
        className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-1 pb-1 sm:gap-3"
      >
        {products.map((p) => (
          <div key={p.slug} className="w-[160px] shrink-0 snap-start sm:w-[185px] lg:w-[200px]">
            <ProductCard product={p} />
          </div>
        ))}
        {trailing && <div className="w-[190px] shrink-0 snap-start sm:w-[220px]">{trailing}</div>}
      </div>
      {products.length > 4 && (
        <>
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="قبلی"
            className="absolute -start-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink shadow-card transition hover:bg-surface3 lg:grid"
          >
            <Icon name="chevronRight" size={17} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="بعدی"
            className="absolute -end-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink shadow-card transition hover:bg-surface3 lg:grid"
          >
            <Icon name="chevronLeft" size={17} />
          </button>
        </>
      )}
    </div>
  );
}
