"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { Rating } from "@/components/ui/Rating";
import { useStore } from "@/components/providers/StoreProvider";
import type { Product } from "@/data/site";

export function ProductReviews({ product }: { product: Product }) {
  const { showToast } = useStore();
  const [formOpen, setFormOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [rate, setRate] = useState(5);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const reviews = product.reviews ?? 0;
  const rating = product.rating ?? 0;

  const samples = [
    {
      name: "بازدیدکننده مهمان",
      badge: "نظردهنده‌ی برتر",
      date: "۲۸ آبان ۱۴۰۴",
      text: `من این ${product.name} را از لومینا خریدم و بعد از یک هفته استفاده واقعاً راضی‌ام. کیفیتش عالیه و بسته‌بندی سالم رسید.`,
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

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || text.trim().length < 10) {
      showToast("نام و متن نظر را کامل وارد کنید", "error");
      return;
    }
    setSent(true);
    setFormOpen(false);
    showToast("نظر شما ثبت شد و پس از تأیید نمایش داده می‌شود");
  }

  const form = formOpen && (
    <form onSubmit={submit} className="mt-3 rounded-2xl border border-line bg-surface2 p-3.5">
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-[10.5px] text-muted">نام شما</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className="field h-9 text-[11px]" placeholder="نام و نام خانوادگی" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[10.5px] text-muted">امتیاز</span>
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))} className="field h-9 text-[11px]">
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {n.toLocaleString("fa-IR")} ستاره
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-2 block">
        <span className="mb-1 block text-[10.5px] text-muted">متن نظر</span>
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="field min-h-20 resize-y text-[11px]" placeholder="تجربه خود از این محصول را بنویسید…" />
      </label>
      <div className="mt-2 flex gap-2">
        <button type="submit" className="btn-primary px-5 py-2 text-[11px]">
          ثبت نظر
        </button>
        <button type="button" onClick={() => setFormOpen(false)} className="btn-ghost px-4 py-2 text-[11px]">
          انصراف
        </button>
      </div>
    </form>
  );

  return (
    <section className="mt-8 rounded-[1.75rem] border border-line bg-surface p-4 shadow-card sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-[15px] font-bold text-ink sm:text-base">
          <Icon name="star" size={17} className="text-[#f5a623]" />
          نظرات کاربران
        </h2>
        {!sent && (
          <button type="button" onClick={() => setFormOpen((v) => !v)} className="btn-primary px-4 py-2 text-[11px]">
            ثبت نظر
          </button>
        )}
      </div>

      {reviews === 0 || rating === 0 ? (
        <>
          <div className="mt-4 flex flex-col items-center justify-center rounded-2xl bg-surface2 px-4 py-10 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-surface text-subtle shadow-sm">
              <Icon name="star" size={26} />
            </span>
            <p className="mt-3 text-[13px] font-bold text-ink">{sent ? "نظر شما ثبت شد" : "هنوز نظری ثبت نشده است"}</p>
            <p className="mt-1 max-w-xs text-[10.5px] leading-5 text-muted">
              {sent
                ? "پس از تأیید کارشناسان، نظر شما در این بخش نمایش داده می‌شود."
                : "اولین نفری باشید که تجربه خود از این محصول را ثبت می‌کند."}
            </p>
            {!sent && (
              <button type="button" onClick={() => setFormOpen(true)} className="mt-3 text-[11px] font-medium text-strong hover:underline">
                ثبت اولین نظر
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="mt-3 grid gap-3 md:grid-cols-[220px_1fr]">
          <div className="rounded-2xl border border-line bg-surface2 p-4 text-center">
            <p className="text-3xl font-bold text-ink">{rating.toLocaleString("fa-IR")}</p>
            <div className="mt-1 flex justify-center">
              <Rating value={rating} showValue={false} size={16} />
            </div>
            <p className="mt-1 text-[10.5px] text-muted">از {reviews.toLocaleString("fa-IR")} نظر</p>
            <div className="mt-3 space-y-1.5">
              {[5, 4, 3, 2, 1].map((n) => {
                const pct = n === Math.round(rating) ? 72 : n === Math.round(rating) - 1 ? 18 : 4;
                return (
                  <div key={n} className="flex items-center gap-2 text-[9.5px] text-subtle">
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
            <div className="space-y-2.5">
              {samples.map((r) => (
                <div key={r.name} className="rounded-2xl border border-line p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-surface3 text-[11px] font-bold text-muted">ب</span>
                      <div>
                        <p className="text-[11.5px] font-medium text-ink">{r.name}</p>
                        <span className="rounded-full bg-brandsoft px-1.5 text-[9px] text-strong">{r.badge}</span>
                      </div>
                    </div>
                    <span className="text-[9.5px] text-subtle">{r.date}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <Rating value={5} showValue={false} size={11} />
                    <span className="text-[9.5px] text-subtle">خرید تأییدشده</span>
                  </div>
                  <p className="mt-2 text-[11.5px] leading-6 text-muted">{r.text}</p>
                  <button type="button" className="mt-2 flex items-center gap-1 text-[10px] text-subtle hover:text-strong">
                    <Icon name="check" size={11} /> مفید بود ({r.likes.toLocaleString("fa-IR")})
                  </button>
                </div>
              ))}
            </div>
            <button type="button" className="btn-ghost mt-2 w-full py-2 text-[11px]">
              نمایش همه نظرات
            </button>
          </div>
        </div>
      )}

      {form}
    </section>
  );
}
