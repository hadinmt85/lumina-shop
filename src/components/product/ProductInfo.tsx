"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { Rating } from "@/components/ui/Rating";
import { useStore } from "@/components/providers/StoreProvider";
import { discountOf, getBrand, type Product } from "@/data/site";
import { toman } from "@/lib/format";

const featureSets: Record<Product["root"], string[]> = {
  cosmetic: [
    "پوشش یکدست و طبیعی",
    "ماندگاری طولانی و مقاوم",
    "بافت سبک و راحت روی پوست",
    "مناسب استفاده روزانه",
    "حاوی مواد مرطوب‌کننده",
    "بدون تست حیوانی",
  ],
  skin: [
    "آبرسانی و مرطوب‌کنندگی عمیق",
    "بافت سبک و جذب سریع",
    "مناسب انواع پوست",
    "حاوی مواد مؤثره گیاهی",
    "بدون الکل و پارابن",
    "تست‌شده زیر نظر متخصصان پوست",
  ],
  body: [
    "لایه‌برداری ملایم و مؤثر",
    "نرم‌کننده و مرطوب‌کننده پوست",
    "مناسب استفاده روزانه",
    "بافت سبک و خوش‌رایحه",
    "بدون مواد حساسیت‌زا",
    "حجم اقتصادی و مقرون‌به‌صرفه",
  ],
  hair: [
    "تقویت و ترمیم مو",
    "کاهش ریزش و شکستگی",
    "مناسب انواع مو",
    "بافت سبک و بدون سنگینی",
    "حاوی عصاره‌های گیاهی",
    "استفاده آسان و روزانه",
  ],
};

export function ProductInfo({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWished, showToast } = useStore();
  const [shade, setShade] = useState<string | undefined>(undefined);
  const [highlight, setHighlight] = useState(false);
  const colorsRef = useRef<HTMLDivElement>(null);
  const off = discountOf(product);
  const brand = getBrand(product.brand);
  const wished = isWished(product.slug);
  const hasColors = !!product.colors?.length;
  const features = featureSets[product.root];
  const points = Math.max(1, Math.round(product.price * 0.001));

  function scrollToColors() {
    setHighlight(true);
    colorsRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => setHighlight(false), 1800);
    showToast("یکی از رنگ‌ها را انتخاب کنید", "info");
  }

  function cta() {
    if (hasColors && !shade) {
      scrollToColors();
      return;
    }
    addToCart(product.slug, 1, shade);
  }

  const ctaLabel = hasColors ? (shade ? "افزودن به سبد خرید" : "انتخاب رنگ") : "افزودن به سبد خرید";

  return (
    <div className="min-w-0">
      <div className="flex items-start justify-between gap-3">
        <h1 className="text-[22px] font-bold leading-9 text-ink sm:text-[26px]">{product.name}</h1>
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label="علاقه‌مندی"
          className={`mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${
            wished ? "border-brand bg-brandsoft text-strong" : "border-line bg-surface text-muted hover:text-strong"
          }`}
        >
          <Icon name="heart" size={17} className={wished ? "fill-current" : ""} />
        </button>
      </div>

      <p className="mt-1 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-subtle" dir="ltr">
        {product.nameEn}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
        <Link
          href={`/brand/${product.brand}`}
          className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] text-muted transition hover:border-brand/50 hover:text-strong"
        >
          <span className="grid h-4 w-4 place-items-center rounded bg-surface3 text-[8px] font-bold text-subtle">
            {brand?.nameEn.slice(0, 1)}
          </span>
          {brand?.name}
        </Link>
        <Link
          href={product.categoryHref}
          className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] text-muted transition hover:border-brand/50 hover:text-strong"
        >
          <Icon name="grid" size={12} />
          {product.category}
        </Link>
      </div>

      <div className="mt-3 flex justify-center">
        {product.rating ? (
          <Rating value={product.rating} count={product.reviews} size={14} />
        ) : (
          <span className="flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1.5 text-[10.5px] font-medium text-amber-700">
            <Icon name="star" size={12} />
            اولین نظر را شما ثبت کنید
          </span>
        )}
      </div>

      <ul className="mt-5 space-y-2.5">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-[12px] text-muted sm:text-[12.5px]">
            <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <Icon name="check" size={11} />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-5 rounded-[1.75rem] border border-line bg-surface p-4 shadow-card">
        <div className="text-end">
          {product.oldPrice && (
            <div className="flex items-center justify-end gap-2">
              <s className="text-[11px] text-subtle">{toman(product.oldPrice)} تومان</s>
              <span className="rounded-full bg-[#e11d48]/10 px-2 py-0.5 text-[10px] font-bold text-[#e11d48]">
                {off.toLocaleString("fa-IR")}٪ تخفیف
              </span>
            </div>
          )}
          <div className="mt-1 flex items-baseline justify-end gap-1.5">
            <span className="text-[26px] font-bold text-ink sm:text-[30px]">{toman(product.price)}</span>
            <span className="text-[11px] text-muted">تومان</span>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-y-1 border-t border-line pt-2 text-[9.5px] text-subtle">
          <span className="flex items-center gap-1">
            <Icon name="clock" size={11} /> آخرین تغییر قیمت: امروز
          </span>
          <span className="flex items-center gap-1">
            <span className="text-amber-500">♛</span> امتیاز باشگاه مشتریان {toman(points)}
          </span>
        </div>

        <div className="mt-3 border-t border-line pt-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[12px] font-bold text-ink">رنگ</span>
            <span className="text-[10.5px] text-subtle">
              {hasColors ? `${product.colors!.length.toLocaleString("fa-IR")} رنگ` : "تک‌رنگ"}
            </span>
          </div>

          {hasColors ? (
            <div
              ref={colorsRef}
              className={`flex flex-wrap gap-2 rounded-xl p-1 transition ${
                highlight ? "ring-2 ring-brand ring-offset-2 ring-offset-surface" : ""
              }`}
            >
              {product.colors!.map((c, i) => {
                const soldOut = product.soldOutColors?.includes(i);
                const active = shade === c && !soldOut;
                return (
                  <button
                    key={c + i}
                    type="button"
                    disabled={soldOut}
                    onClick={() => setShade(c)}
                    aria-label={soldOut ? `رنگ ${i + 1} ناموجود` : `رنگ ${i + 1}`}
                    title={soldOut ? "ناموجود" : "انتخاب رنگ"}
                    className={`relative grid h-8 w-8 place-items-center rounded-full ring-1 ring-black/10 transition sm:h-9 sm:w-9 ${
                      active ? "ring-2 ring-strong ring-offset-2 ring-offset-surface" : ""
                    } ${soldOut ? "cursor-not-allowed opacity-55" : "hover:scale-105"}`}
                    style={{ background: c }}
                  >
                    {soldOut && (
                      <span className="absolute left-1/2 top-1/2 h-px w-[132%] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-strong/70" />
                    )}
                    {active && <Icon name="check" size={13} className="text-white drop-shadow" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-xl bg-surface2 px-3 py-2 text-[11px] text-muted">
              <span className="h-4 w-4 rounded-full bg-gradient-to-br from-[#d7a890] to-[#a97c65]" />
              این محصول در یک رنگ عرضه می‌شود
            </div>
          )}

          <button
            type="button"
            onClick={cta}
            className={
              hasColors && !shade
                ? "mt-3 w-full rounded-full border border-brand/60 bg-brandsoft py-2.5 text-[12px] font-semibold text-strong transition hover:bg-brandsoft/70"
                : "btn-primary mt-3 w-full py-2.5 text-[12px]"
            }
          >
            {ctaLabel}
          </button>

          {hasColors && !shade && (
            <p className="mt-1.5 text-center text-[9.5px] text-subtle">برای افزودن به سبد، ابتدا رنگ را انتخاب کنید</p>
          )}
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brandsoft text-strong">
            <Icon name="shield" size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-[11.5px] font-bold text-ink">ضمانت اصالت کالا</p>
            <p className="mt-0.5 text-[9.5px] leading-4 text-muted">تمام کالاها با ضمانت اصالت به فروش می‌رسند.</p>
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky-50 text-sky-600">
            <Icon name="truck" size={18} />
          </span>
          <div className="min-w-0">
            <p className="text-[11.5px] font-bold text-ink">ارسال سریع</p>
            <p className="mt-0.5 text-[9.5px] leading-4 text-muted">ارسال ظرف ۱ تا ۳ روز کاری به سراسر کشور.</p>
          </div>
        </div>
      </div>

      {/* sticky mobile bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-3 py-2 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center gap-2">
          <div className="min-w-0 flex-1 ps-1">
            <p className="text-[9px] text-subtle">قیمت محصول</p>
            <p className="truncate text-[13px] font-bold text-ink">
              {toman(product.price)} <span className="text-[9px] font-normal text-muted">تومان</span>
            </p>
          </div>
          <button
            type="button"
            onClick={cta}
            className="btn-primary h-10 shrink-0 px-5 text-[11px]"
          >
            {ctaLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
