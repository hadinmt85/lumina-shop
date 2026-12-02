"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { useStore } from "@/components/providers/StoreProvider";
import { getProduct, products } from "@/data/site";
import { toman } from "@/lib/format";

export function CartView() {
  const {
    cart,
    updateQty,
    removeItem,
    subtotal,
    discount,
    shipping,
    total,
    coupon,
    applyCoupon,
    removeCoupon,
    clearCart,
  } = useStore();
  const [code, setCode] = useState("");

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[1.5rem] border border-line bg-surface py-16 text-center shadow-card">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-surface3 text-subtle">
          <Icon name="cart" size={36} />
        </span>
        <h2 className="mt-4 text-base font-bold text-ink">سبد خرید شما خالی است</h2>
        <p className="mt-1 max-w-xs text-xs leading-6 text-muted">
          هنوز محصولی به سبد اضافه نکرده‌اید. از میان محصولات پرفروش و تخفیف‌دار لومینا انتخاب کنید.
        </p>
        <div className="mt-4 flex gap-2">
          <Link href="/shop" className="btn-primary px-5 py-2.5 text-xs">
            شروع خرید
          </Link>
          <Link href="/shop?sort=discount" className="btn-ghost px-5 py-2.5 text-xs">
            تخفیفات ویژه
          </Link>
        </div>
        <div className="mt-8 w-full max-w-2xl">
          <p className="mb-2 text-xs font-bold text-ink">پیشنهاد برای شما</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {products.slice(0, 4).map((p) => (
              <Link key={p.slug} href={`/product/${p.slug}`} className="rounded-2xl border border-line bg-surface2 p-2">
                <Image src={p.image} alt={p.name} width={120} height={120} className="mx-auto h-20 w-20 object-contain" />
                <p className="mt-1 line-clamp-1 text-[10px] text-muted">{p.name}</p>
                <p className="text-[11px] font-bold text-ink">{toman(p.price)} تومان</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_360px] lg:items-start">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-2xl border border-line bg-surface px-3.5 py-2.5 shadow-card">
          <p className="text-[12px] text-muted">
            <b className="text-ink">{cart.length.toLocaleString("fa-IR")}</b> قلم کالا در سبد خرید
          </p>
          <button type="button" onClick={clearCart} className="flex items-center gap-1 text-[11px] text-strong hover:underline">
            <Icon name="trash" size={13} />
            حذف همه
          </button>
        </div>

        {cart.map((item) => {
          const p = getProduct(item.slug);
          if (!p) return null;
          return (
            <article key={`${item.slug}-${item.shade ?? ""}`} className="flex gap-3 rounded-2xl border border-line bg-surface p-3 shadow-card">
              <Link href={`/product/${p.slug}`} className="grid h-24 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-surface2">
                <Image src={p.image} alt={p.name} width={120} height={140} className="h-full w-full object-contain p-1.5" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link href={`/product/${p.slug}`} className="line-clamp-2 text-[12.5px] font-medium leading-6 text-ink hover:text-strong">
                      {p.name}
                    </Link>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-subtle">
                      <span>{p.category}</span>
                      {item.shade && (
                        <span className="flex items-center gap-1">
                          <span className="h-2.5 w-2.5 rounded-full ring-1 ring-black/10" style={{ background: item.shade }} />
                          رنگ انتخاب‌شده
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug, item.shade)}
                    aria-label="حذف از سبد"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-subtle hover:bg-surface3 hover:text-strong"
                  >
                    <Icon name="trash" size={15} />
                  </button>
                </div>

                <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2">
                  <div className="flex items-center rounded-full border border-line bg-surface2">
                    <button
                      type="button"
                      onClick={() => updateQty(item.slug, item.qty + 1, item.shade)}
                      className="grid h-8 w-8 place-items-center rounded-full text-ink hover:bg-surface3"
                      aria-label="افزایش"
                    >
                      <Icon name="plus" size={14} />
                    </button>
                    <span className="w-6 text-center text-xs font-bold">{item.qty.toLocaleString("fa-IR")}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.slug, item.qty - 1, item.shade)}
                      className="grid h-8 w-8 place-items-center rounded-full text-ink hover:bg-surface3"
                      aria-label="کاهش"
                    >
                      {item.qty === 1 ? <Icon name="trash" size={14} className="text-strong" /> : <Icon name="minus" size={14} />}
                    </button>
                  </div>

                  <div className="text-end">
                    <p className="text-[10px] text-subtle">قیمت واحد: {toman(p.price)} تومان</p>
                    <p className="text-sm font-bold text-ink">
                      {toman(p.price * item.qty)} <span className="text-[10px] font-normal text-muted">تومان</span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        <Link href="/shop" className="flex items-center gap-1 text-[11px] text-muted hover:text-strong">
          <Icon name="arrowLeft" size={14} />
          ادامه خرید
        </Link>
      </div>

      <aside className="lg:sticky lg:top-[124px]">
        <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
          <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold text-ink">
            <Icon name="card" size={17} className="text-strong" />
            خلاصه سفارش
          </h2>

          <div className="space-y-2 text-[12px]">
            <div className="flex items-center justify-between text-muted">
              <span>جمع سبد خرید</span>
              <span className="tnum text-ink">{toman(subtotal)} تومان</span>
            </div>
            {discount > 0 && (
              <div className="flex items-center justify-between text-emerald-600">
                <span>تخفیف ({coupon})</span>
                <span className="tnum">−{toman(discount)} تومان</span>
              </div>
            )}
            <div className="flex items-center justify-between text-muted">
              <span>هزینه ارسال</span>
              <span className={shipping === 0 ? "text-emerald-600" : "text-ink"}>
                {shipping === 0 ? "رایگان" : `${toman(shipping)} تومان`}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between border-t border-line pt-2.5 text-sm font-bold text-ink">
              <span>مبلغ قابل پرداخت</span>
              <span className="tnum">
                {toman(total)} <span className="text-[10px] font-normal text-muted">تومان</span>
              </span>
            </div>
          </div>

          <div className="mt-3 border-t border-line pt-3">
            <label className="mb-1.5 block text-[11px] font-medium text-ink">کد تخفیف</label>
            {coupon ? (
              <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-[11px] text-emerald-700">
                <span className="flex items-center gap-1">
                  <Icon name="check" size={13} /> کد {coupon} اعمال شد
                </span>
                <button type="button" onClick={removeCoupon} className="text-[10px] underline">
                  حذف
                </button>
              </div>
            ) : (
              <div className="flex gap-1.5">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="مثلاً FIRST"
                  className="field h-9 text-[11px]"
                  dir="ltr"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (applyCoupon(code)) setCode("");
                  }}
                  className="btn-ghost h-9 shrink-0 px-3 text-[11px]"
                >
                  اعمال
                </button>
              </div>
            )}
            <p className="mt-1.5 text-[10px] text-subtle">کد FIRST برای ۱۰٪ تخفیف اولین خرید</p>
          </div>

          <Link href="/checkout" className="btn-primary mt-3 w-full py-3 text-sm">
            تکمیل خرید و پرداخت
            <Icon name="arrowLeft" size={16} />
          </Link>

          <div className="mt-3 space-y-1.5 text-[10px] text-muted">
            <p className="flex items-center gap-1.5">
              <Icon name="shield" size={13} className="text-emerald-500" /> ضمانت اصالت و سلامت کالا
            </p>
            <p className="flex items-center gap-1.5">
              <Icon name="truck" size={13} className="text-sky-500" /> ارسال رایگان بالای ۲ میلیون تومان
            </p>
            <p className="flex items-center gap-1.5">
              <Icon name="lock" size={13} className="text-violet-500" /> پرداخت امن از طریق درگاه زرین‌پال
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
