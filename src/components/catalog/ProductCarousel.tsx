"use client";

import { useRef } from "react";
import { Icon } from "@/components/ui/Icons";
import { ProductCard } from "@/components/catalog/ProductCard";
import type { Product } from "@/data/site";

export function ProductCarousel({ products, trailing }: { products: Product[]; trailing?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function scroll(direction: -1 | 1) {
    const el = ref.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    if (!cards.length) return;

    // پیدا کردن کارتی که در لبه‌ی شروع (سمت راست در RTL) قرار دارد
    const rect = el.getBoundingClientRect();
    const rtl = getComputedStyle(el).direction === "rtl";
    const anchor = rtl ? rect.right : rect.left;
    let current = 0;
    let best = Number.POSITIVE_INFINITY;
    cards.forEach((card, i) => {
      const r = card.getBoundingClientRect();
      const edge = rtl ? r.right : r.left;
      const distance = Math.abs(edge - anchor);
      if (distance < best) {
        best = distance;
        current = i;
      }
    });

    // direction = -1 → محصولات قبلی (حرکت به راست) | direction = 1 → محصولات بعدی (حرکت به چپ)
    const target = Math.max(0, Math.min(cards.length - 1, current + direction * 2));
    const targetRect = cards[target].getBoundingClientRect();
    const delta = rtl ? targetRect.right - rect.right : targetRect.left - rect.left;
    el.scrollBy({ left: delta, behavior: "smooth" });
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
            onClick={() => scroll(1)}
            aria-label="محصولات بعدی"
            className="absolute -start-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink shadow-card transition hover:bg-surface3 lg:grid"
          >
            <Icon name="chevronRight" size={17} />
          </button>
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="محصولات قبلی"
            className="absolute -end-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-ink shadow-card transition hover:bg-surface3 lg:grid"
          >
            <Icon name="chevronLeft" size={17} />
          </button>
        </>
      )}
    </div>
  );
}
