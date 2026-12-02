"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icons";
import { ProductCard } from "@/components/catalog/ProductCard";
import { useStore } from "@/components/providers/StoreProvider";
import { products } from "@/data/site";

export function WishlistView() {
  const { wishlist } = useStore();
  const list = products.filter((p) => wishlist.includes(p.slug));

  if (list.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[1.5rem] border border-line bg-surface py-16 text-center shadow-card">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-surface3 text-subtle">
          <Icon name="heart" size={34} />
        </span>
        <h2 className="mt-4 text-base font-bold text-ink">لیست علاقه‌مندی‌های شما خالی است</h2>
        <p className="mt-1 max-w-xs text-xs leading-6 text-muted">
          با کلیک روی آیکون قلب محصولات، آن‌ها را برای خرید بعدی ذخیره کنید.
        </p>
        <Link href="/shop" className="btn-primary mt-4 px-5 py-2.5 text-xs">
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mb-3 text-[11px] text-muted">
        <b className="text-ink">{list.length.toLocaleString("fa-IR")}</b> محصول در لیست علاقه‌مندی‌ها
      </p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
        {list.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </>
  );
}
