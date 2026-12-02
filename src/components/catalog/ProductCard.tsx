"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icons";
import { Rating } from "@/components/ui/Rating";
import { useStore } from "@/components/providers/StoreProvider";
import { discountOf, getBrand, type Product } from "@/data/site";
import { toman } from "@/lib/format";

export function ProductCard({ product, className = "" }: { product: Product; className?: string }) {
  const { addToCart, toggleWishlist, isWished } = useStore();
  const off = discountOf(product);
  const wished = isWished(product.slug);

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[22px] border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-float ${className}`}
    >
      <div className="relative">
        <Link
          href={`/product/${product.slug}`}
          className="block aspect-square overflow-hidden bg-surface2 p-3"
          aria-label={product.name}
        >
          <Image
            src={product.image}
            alt={product.name}
            width={420}
            height={420}
            className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.06]"
            loading="lazy"
          />
        </Link>

        {/* badges */}
        <div className="pointer-events-none absolute start-2.5 top-2.5 flex flex-col items-start gap-1">
          {product.isNew && (
            <span className="rounded-lg bg-[#2f80ed] px-2 py-0.5 text-[10px] font-medium text-white shadow-sm">جدید</span>
          )}
          {product.expiring && (
            <span className="rounded-lg bg-[#f59e0b] px-2 py-0.5 text-[10px] font-medium text-white shadow-sm">
              نزدیک انقضا
            </span>
          )}
          {off > 0 && (
            <span className="rounded-lg bg-[#e11d48] px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
              {off.toLocaleString("fa-IR")}٪
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label={wished ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          className={`absolute end-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full border border-line/70 bg-surface/80 backdrop-blur transition hover:scale-105 ${
            wished ? "text-strong" : "text-muted hover:text-strong"
          }`}
        >
          <Icon name="heart" size={16} className={wished ? "fill-current" : ""} />
        </button>

        <button
          type="button"
          onClick={() => addToCart(product.slug)}
          aria-label="افزودن به سبد خرید"
          title="افزودن به سبد خرید"
          className="absolute bottom-2.5 start-2.5 hidden h-9 w-9 place-items-center rounded-full bg-strong text-white shadow-lg transition duration-300 hover:bg-[#a30000] lg:grid lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <Icon name="cart" size={17} />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3">
        <div className="flex items-center gap-1 overflow-hidden text-[10px] text-subtle">
          <Link href={`/brand/${product.brand}`} className="truncate hover:text-strong">
            {getBrand(product.brand)?.name ?? product.brand}
          </Link>
          <span className="text-line">|</span>
          <Link href={product.categoryHref} className="truncate hover:text-strong">
            {product.category}
          </Link>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-1 line-clamp-2 min-h-[2.9em] text-[12.5px] font-medium leading-[1.45] text-ink transition hover:text-strong sm:text-[13px]"
        >
          {product.name}
        </Link>

        <div className="mt-1.5">
          <Rating value={product.rating} count={product.reviews} size={12} />
        </div>

        {product.colors && product.colors.length > 0 && (
          <div className="mt-2 flex items-center gap-1">
            {product.colors.slice(0, 5).map((c, i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10"
                style={{ background: c }}
                title="تنوع رنگ"
              />
            ))}
            {product.colors.length > 5 && (
              <span className="text-[9px] text-subtle">+{product.colors.length - 5}</span>
            )}
          </div>
        )}

        <div className="mt-auto pt-2.5">
          {product.oldPrice && (
            <div className="flex items-center gap-1.5">
              <s className="text-[10.5px] text-subtle/80">{toman(product.oldPrice)}</s>
              <span className="text-[10px] text-subtle">تومان</span>
            </div>
          )}
          <div className="flex items-baseline gap-1">
            <span className="text-[14px] font-bold text-ink sm:text-[15px]">{toman(product.price)}</span>
            <span className="text-[10px] text-muted">تومان</span>
          </div>
        </div>
      </div>
    </article>
  );
}
