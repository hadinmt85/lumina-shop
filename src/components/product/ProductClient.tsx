"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { Rating } from "@/components/ui/Rating";
import { useStore } from "@/components/providers/StoreProvider";
import { discountOf, getBrand, type Product } from "@/data/site";
import { toman } from "@/lib/format";

/* ------------------------------- gallery ------------------------------- */
export function ProductGallery({ product }: { product: Product }) {
  const images = product.images?.length ? product.images : [product.image];
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState(false);
  const off = discountOf(product);

  function move(dir: number) {
    setIdx((i) => (i + dir + images.length) % images.length);
  }

  return (
    <div className="min-w-0 lg:sticky lg:top-[124px]">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface p-2 shadow-card">
        <div className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-surface2">
          <button type="button" onClick={() => setZoom(true)} className="block h-full w-full cursor-zoom-in" aria-label="بزرگ‌نمایی تصویر">
            <Image
              key={images[idx]}
              src={images[idx]}
              alt={product.name}
              width={900}
              height={900}
              priority
              className="h-full w-full object-contain p-4 transition duration-500 hover:scale-105 sm:p-8"
            />
          </button>

          {off > 0 && (
            <span className="absolute start-3 top-3 rounded-lg bg-[#e11d48] px-2 py-1 text-[11px] font-bold text-white shadow">
              {off.toLocaleString("fa-IR")}٪ تخفیف
            </span>
          )}

          <span className="absolute bottom-3 end-3 flex items-center gap-1 rounded-full bg-surface/80 px-2.5 py-1 text-[10px] text-muted backdrop-blur">
            <Icon name="zoom" size={13} /> برای بزرگ‌نمایی کلیک کنید
          </span>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="تصویر بعدی"
                className="absolute end-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-sm hover:bg-surface"
              >
                <Icon name="chevronRight" size={16} />
              </button>
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="تصویر قبلی"
                className="absolute start-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface/90 text-ink shadow-sm hover:bg-surface"
              >
                <Icon name="chevronLeft" size={16} />
              </button>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
            {images.map((img, i) => (
              <button
                key={img + i}
                type="button"
                onClick={() => setIdx(i)}
                className={`grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl border bg-surface2 p-1 transition ${
                  i === idx ? "border-brand ring-2 ring-brand/20" : "border-line hover:border-brand/50"
                }`}
                aria-label={`تصویر ${i + 1}`}
              >
                <Image src={img} alt="" width={80} height={80} className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        )}
      </div>

      {zoom && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={() => setZoom(false)}>
          <div className="relative max-h-full w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoom(false)}
              aria-label="بستن"
              className="absolute -top-3 end-0 z-10 grid h-9 w-9 place-items-center rounded-full bg-surface text-ink shadow-lg"
            >
              <Icon name="close" size={18} />
            </button>
            <Image src={images[idx]} alt={product.name} width={1200} height={1200} className="max-h-[85vh] w-full rounded-3xl bg-surface object-contain p-4" />
            {images.length > 1 && (
              <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-2">
                <button type="button" onClick={() => move(-1)} aria-label="قبلی" className="grid h-10 w-10 place-items-center rounded-full bg-surface/80 text-ink">
                  <Icon name="chevronRight" size={18} />
                </button>
                <button type="button" onClick={() => move(1)} aria-label="بعدی" className="grid h-10 w-10 place-items-center rounded-full bg-surface/80 text-ink">
                  <Icon name="chevronLeft" size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------- purchase ------------------------------- */
export function ProductPurchase({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWished, closeCart } = useStore();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [shade, setShade] = useState<string | undefined>(product.colors?.[0]);
  const off = discountOf(product);
  const wished = isWished(product.slug);
  const brand = getBrand(product.brand);
  const saving = product.oldPrice ? product.oldPrice - product.price : 0;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 text-[11px] text-subtle">
        <a href={`/brand/${product.brand}`} className="rounded-full bg-surface2 px-2.5 py-1 text-muted hover:text-strong">
          {brand?.name}
        </a>
        <span className="text-line">|</span>
        <a href={product.categoryHref} className="hover:text-strong">
          {product.category}
        </a>
        {product.origin && (
          <>
            <span className="text-line">|</span>
            <span>ساخت {product.origin}</span>
          </>
        )}
      </div>

      <h1 className="mt-2 text-lg font-bold leading-8 text-ink sm:text-2xl">{product.name}</h1>
      <p className="mt-0.5 text-right text-[12px] text-subtle" dir="ltr">
        {product.nameEn}
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Rating value={product.rating} count={product.reviews} />
        {product.expiring && (
          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">نزدیک انقضا</span>
        )}
        {product.volume && (
          <span className="rounded-full bg-surface2 px-2 py-0.5 text-[10px] text-muted">{product.volume}</span>
        )}
      </div>

      {product.summary && <p className="mt-3 text-[12.5px] leading-6 text-muted">{product.summary}</p>}

      <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
        {(product.specs ?? []).slice(0, 4).map((s) => (
          <li key={s.label} className="flex items-center gap-1.5 text-[11.5px] text-muted">
            <Icon name="check" size={13} className="shrink-0 text-emerald-500" />
            <span className="text-subtle">{s.label}:</span>
            <span className="text-ink">{s.value}</span>
          </li>
        ))}
      </ul>

      {product.colors && product.colors.length > 0 && (
        <div className="mt-4 rounded-2xl border border-line bg-surface p-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-bold text-ink">
              انتخاب رنگ <span className="font-normal text-subtle">({product.colors.length.toLocaleString("fa-IR")} رنگ)</span>
            </p>
            {shade && <span className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: shade }} />}
          </div>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c, i) => (
              <button
                key={c + i}
                type="button"
                onClick={() => setShade(c)}
                aria-label={`رنگ ${i + 1}`}
                className={`grid h-8 w-8 place-items-center rounded-full transition ${
                  shade === c ? "ring-2 ring-strong ring-offset-2 ring-offset-surface" : "ring-1 ring-line hover:ring-brand"
                }`}
                style={{ background: c }}
              >
                {shade === c && <Icon name="check" size={13} className="text-white drop-shadow" />}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 rounded-2xl border border-line bg-surface p-3.5">
        <div className="flex items-end justify-between gap-2">
          <div>
            {product.oldPrice && (
              <div className="flex items-center gap-2">
                <s className="text-[12px] text-subtle">{toman(product.oldPrice)} تومان</s>
                <span className="rounded-full bg-[#e11d48]/10 px-2 py-0.5 text-[10px] font-bold text-[#e11d48]">
                  {off.toLocaleString("fa-IR")}٪ تخفیف
                </span>
              </div>
            )}
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-ink sm:text-2xl">{toman(product.price)}</span>
              <span className="text-xs text-muted">تومان</span>
            </div>
            {saving > 0 && (
              <p className="mt-1 text-[11px] text-emerald-600">سود شما از این خرید: {toman(saving)} تومان</p>
            )}
          </div>
          <span className="flex items-center gap-1 text-[10px] text-subtle">
            <Icon name="refresh" size={12} /> آخرین تغییر قیمت: امروز
          </span>
        </div>

        {product.stock !== undefined && product.stock <= 10 && (
          <p className="mt-2 flex items-center gap-1 text-[11px] text-amber-600">
            <Icon name="fire" size={13} />
            تنها {product.stock.toLocaleString("fa-IR")} عدد در انبار باقی مانده است
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <div className="flex h-11 items-center rounded-full border border-line bg-surface2">
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="grid h-11 w-9 place-items-center rounded-full text-ink hover:bg-surface3"
              aria-label="افزایش تعداد"
            >
              <Icon name="plus" size={15} />
            </button>
            <span className="w-7 text-center text-sm font-bold">{qty.toLocaleString("fa-IR")}</span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="grid h-11 w-9 place-items-center rounded-full text-ink hover:bg-surface3"
              aria-label="کاهش تعداد"
            >
              <Icon name="minus" size={15} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.slug, qty, shade)}
            className="btn-primary order-last h-11 w-full text-sm sm:order-none sm:w-auto sm:flex-1"
          >
            <Icon name="cart" size={18} />
            افزودن به سبد خرید
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.slug)}
            aria-label="علاقه‌مندی"
            className={`ms-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border transition sm:ms-0 ${
              wished ? "border-brand bg-brandsoft text-strong" : "border-line bg-surface text-muted hover:text-strong"
            }`}
          >
            <Icon name="heart" size={18} className={wished ? "fill-current" : ""} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            addToCart(product.slug, qty, shade);
            closeCart();
            router.push("/checkout");
          }}
          className="mt-2 h-10 w-full rounded-full border border-ink/15 bg-surface3 text-[12px] font-medium text-ink transition hover:bg-surface2"
        >
          خرید سریع
        </button>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          { icon: "shield" as const, title: "ضمانت اصالت کالا", desc: "تضمین اورجینال بودن" },
          { icon: "truck" as const, title: "ارسال ظرف ۱ تا ۳ روز", desc: "ارسال سریع و ایمن" },
          { icon: "refresh" as const, title: "۷ روز مهلت بازگشت", desc: "بازگشت آسان کالا" },
          { icon: "card" as const, title: "پرداخت امن", desc: "درگاه زرین‌پال" },
        ].map((f) => (
          <div key={f.title} className="flex items-center gap-2 rounded-xl border border-line bg-surface2 px-2.5 py-2">
            <Icon name={f.icon} size={16} className="shrink-0 text-strong" />
            <div className="min-w-0">
              <p className="truncate text-[10.5px] font-medium text-ink">{f.title}</p>
              <p className="truncate text-[9.5px] text-subtle">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------- tabs -------------------------------- */
export function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState<"about" | "specs" | "reviews">("about");
  const reviews = product.reviews ?? 0;
  const rating = product.rating ?? 0;

  const sampleReviews = [
    {
      name: "بازدیدکننده مهمان",
      badge: "نظردهنده‌ی برتر",
      date: "۲۸ آبان ۱۴۰۴",
      text: `من این ${product.name} رو از لومینا خریدم و بعد از یک هفته استفاده واقعاً راضی‌ام. کیفیتش عالیه و بسته‌بندی سالم رسید.`,
      likes: 12,
    },
    {
      name: "سارا م.",
      badge: "خریدار محصول",
      date: "۱۴ آبان ۱۴۰۴",
      text: "اورجینال بود و با توضیحات سایت دقیقاً مطابقت داشت. ارسال هم سریع انجام شد. حتماً دوباره خرید می‌کنم.",
      likes: 7,
    },
  ];

  return (
    <section className="mt-8 rounded-[1.5rem] border border-line bg-surface shadow-card">
      <div className="flex gap-1 overflow-x-auto border-b border-line px-2 pt-2">
        {[
          { key: "about", label: "درباره محصول" },
          { key: "specs", label: "مشخصات" },
          { key: "reviews", label: `نظرات کاربران (${reviews.toLocaleString("fa-IR")})` },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key as typeof tab)}
            className={`shrink-0 rounded-t-xl px-4 py-2.5 text-[12px] font-medium transition ${
              tab === t.key ? "bg-brandsoft text-strong" : "text-muted hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-5">
        {tab === "about" && (
          <div className="prose-fa max-w-4xl text-[13px]">
            <h2>درباره {product.name}</h2>
            <p>{product.summary}</p>
            <h3>ویژگی‌های کلیدی</h3>
            <ul>
              {[
                "محصول اورجینال با ضمانت اصالت کالا",
                "مناسب استفاده روزانه و انواع پوست",
                "بسته‌بندی استاندارد و تاریخ انقضای معتبر",
                "ارسال سریع از انبار لومینا",
              ].map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <h3>نحوه استفاده</h3>
            <p>
              ابتدا پوست را با یک شوینده ملایم تمیز کنید. مقدار مناسبی از محصول را روی پوست یا موی خود بمالید و
              به آرامی ماساژ دهید. برای بهترین نتیجه، طبق دستور روی بسته‌بندی و به‌صورت منظم استفاده کنید.
            </p>
            <blockquote>
              نکته: در صورت داشتن پوست حساس، قبل از استفاده تست حساسیت روی ناحیه کوچکی از پوست انجام دهید.
            </blockquote>
            <h3>نکات نگهداری</h3>
            <p>دور از نور مستقیم خورشید و در دمای اتاق نگهداری کنید. پس از باز کردن درب، در بازه زمانی توصیه‌شده مصرف کنید.</p>
          </div>
        )}

        {tab === "specs" && (
          <div className="max-w-2xl overflow-hidden rounded-2xl border border-line">
            {(product.specs ?? [{ label: "برند", value: getBrand(product.brand)?.name ?? "" }]).map((s, i) => (
              <div key={s.label} className={`flex items-center justify-between gap-4 px-4 py-3 text-[12px] ${i % 2 ? "bg-surface2" : "bg-surface"}`}>
                <span className="text-subtle">{s.label}</span>
                <span className="font-medium text-ink">{s.value}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "reviews" && (
          <div className="grid gap-5 md:grid-cols-[220px_1fr]">
            <div className="rounded-2xl border border-line bg-surface2 p-4 text-center">
              <p className="text-3xl font-bold text-ink">{rating.toLocaleString("fa-IR")}</p>
              <div className="mt-1 flex justify-center">
                <Rating value={rating} showValue={false} size={16} />
              </div>
              <p className="mt-1 text-[11px] text-muted">از {reviews.toLocaleString("fa-IR")} نظر</p>
              <div className="mt-3 space-y-1.5">
                {[5, 4, 3, 2, 1].map((n) => {
                  const pct = n === Math.round(rating) ? 72 : n === Math.round(rating) - 1 ? 18 : 4;
                  return (
                    <div key={n} className="flex items-center gap-2 text-[10px] text-subtle">
                      <span>{n.toLocaleString("fa-IR")}</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface3">
                        <div className="h-full rounded-full bg-[#f5a623]" style={{ width: `${pct}%` }} />
                      </div>
                      <span>{pct}٪</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="space-y-3">
                {sampleReviews.map((r) => (
                  <div key={r.name} className="rounded-2xl border border-line p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-surface3 text-[11px] font-bold text-muted">ب</span>
                        <div>
                          <p className="text-[12px] font-medium text-ink">{r.name}</p>
                          <span className="rounded-full bg-brandsoft px-1.5 text-[9px] text-strong">{r.badge}</span>
                        </div>
                      </div>
                      <span className="text-[10px] text-subtle">{r.date}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <Rating value={5} showValue={false} size={11} />
                      <span className="text-[10px] text-subtle">خرید تأییدشده</span>
                    </div>
                    <p className="mt-2 text-[12px] leading-6 text-muted">{r.text}</p>
                    <button type="button" className="mt-2 flex items-center gap-1 text-[10px] text-subtle hover:text-strong">
                      <Icon name="check" size={12} /> مفید بود ({r.likes.toLocaleString("fa-IR")})
                    </button>
                  </div>
                ))}
              </div>
              <button type="button" className="btn-ghost mt-3 w-full py-2.5 text-xs">
                نظر خودتان را درباره این محصول بنویسید
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
