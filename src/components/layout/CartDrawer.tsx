"use client";

import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icons";
import { useStore } from "@/components/providers/StoreProvider";
import { getProduct } from "@/data/site";
import { toman } from "@/lib/format";

export function CartDrawer() {
  const { cart, cartOpen, closeCart, updateQty, removeItem, subtotal, discount, total, coupon } = useStore();
  if (!cartOpen) return null;

  const freeThreshold = 2000000;
  const remaining = Math.max(0, freeThreshold - (subtotal - discount));
  const progress = Math.min(100, Math.round(((subtotal - discount) / freeThreshold) * 100));

  return (
    <div className="fixed inset-0 z-[90]">
      <div className="overlay-in absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={closeCart} aria-hidden />
      <aside className="drawer-in absolute inset-y-0 end-0 flex w-full max-w-[420px] flex-col border-s border-line bg-surface shadow-float">
        <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
          <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
            <Icon name="cart" size={19} className="text-strong" />
            سبد خرید
            <span className="rounded-full bg-brandsoft px-2 py-0.5 text-[11px] font-medium text-strong">
              {cart.length.toLocaleString("fa-IR")} قلم
            </span>
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="بستن سبد خرید"
            className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-surface3 hover:text-ink"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="border-b border-line px-4 py-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-1 text-muted">
                <Icon name="truck" size={13} className="text-emerald-500" />
                {remaining > 0 ? `${toman(remaining)} تومان تا ارسال رایگان` : "ارسال شما رایگان است 🎉"}
              </span>
              <span className="text-subtle">{progress.toLocaleString("fa-IR")}٪</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-surface3">
              <div
                className="h-full rounded-full bg-gradient-to-l from-emerald-400 to-emerald-500 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 py-3">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-surface3 text-subtle">
                <Icon name="cart" size={30} />
              </span>
              <p className="text-sm font-medium text-ink">سبد خرید شما خالی است</p>
              <p className="max-w-[220px] text-xs leading-6 text-muted">
                محصولات مورد علاقه‌تان را انتخاب کنید و به سبد اضافه کنید.
              </p>
              <Link href="/shop" onClick={closeCart} className="btn-primary mt-1 px-5 py-2 text-xs">
                شروع خرید
              </Link>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {cart.map((item) => {
                const p = getProduct(item.slug);
                if (!p) return null;
                return (
                  <li key={`${item.slug}-${item.shade ?? ""}`} className="flex gap-2.5 rounded-2xl border border-line bg-surface2 p-2">
                    <Link href={`/product/${p.slug}`} onClick={closeCart} className="grid h-20 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-surface">
                      <Image src={p.image} alt={p.name} width={80} height={100} className="h-full w-full object-contain p-1" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <Link
                        href={`/product/${p.slug}`}
                        onClick={closeCart}
                        className="line-clamp-2 text-[12px] font-medium leading-5 text-ink hover:text-strong"
                      >
                        {p.name}
                      </Link>
                      {item.shade && (
                        <span className="mt-0.5 flex items-center gap-1 text-[10px] text-subtle">
                          <span className="h-2 w-2 rounded-full ring-1 ring-black/10" style={{ background: item.shade }} />
                          رنگ انتخاب‌شده
                        </span>
                      )}
                      <div className="mt-auto flex items-center justify-between pt-1.5">
                        <div className="flex items-center rounded-full border border-line bg-surface">
                          <button
                            type="button"
                            onClick={() => updateQty(item.slug, item.qty + 1, item.shade)}
                            className="grid h-7 w-7 place-items-center rounded-full text-ink hover:bg-surface3"
                            aria-label="افزایش"
                          >
                            <Icon name="plus" size={13} />
                          </button>
                          <span className="w-5 text-center text-[11px] font-semibold">{item.qty.toLocaleString("fa-IR")}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.slug, item.qty - 1, item.shade)}
                            className="grid h-7 w-7 place-items-center rounded-full text-ink hover:bg-surface3"
                            aria-label="کاهش"
                          >
                            {item.qty === 1 ? <Icon name="trash" size={13} className="text-strong" /> : <Icon name="minus" size={13} />}
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] font-bold text-ink">
                            {toman(p.price * item.qty)}
                            <span className="ms-1 text-[9px] font-normal text-muted">تومان</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.slug, item.shade)}
                            aria-label="حذف"
                            className="grid h-6 w-6 place-items-center rounded-full text-subtle hover:bg-surface3 hover:text-strong"
                          >
                            <Icon name="trash" size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-line bg-surface p-4">
            <div className="space-y-1.5 text-[12px]">
              <div className="flex items-center justify-between text-muted">
                <span>جمع سبد خرید</span>
                <span className="tnum text-ink">{toman(subtotal)} تومان</span>
              </div>
              {discount > 0 && (
                <div className="flex items-center justify-between text-emerald-600">
                  <span>تخفیف کد {coupon}</span>
                  <span className="tnum">−{toman(discount)} تومان</span>
                </div>
              )}
              <div className="flex items-center justify-between text-muted">
                <span>هزینه ارسال</span>
                <span className={subtotal - discount >= freeThreshold ? "text-emerald-600" : "text-ink"}>
                  {subtotal - discount >= freeThreshold ? "رایگان" : "۴۵٬۰۰۰ تومان"}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between border-t border-line pt-2 text-sm font-bold text-ink">
                <span>مبلغ قابل پرداخت</span>
                <span className="tnum">
                  {toman(total)} <span className="text-[10px] font-normal text-muted">تومان</span>
                </span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link href="/cart" onClick={closeCart} className="btn-ghost py-2.5 text-xs">
                مشاهده سبد
              </Link>
              <Link href="/checkout" onClick={closeCart} className="btn-primary py-2.5 text-xs">
                تکمیل خرید
                <Icon name="arrowLeft" size={15} />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
