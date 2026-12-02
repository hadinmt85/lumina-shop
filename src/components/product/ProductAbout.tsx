"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { getBrand, type Product } from "@/data/site";

const faqs = [
  { q: "این محصول برای چه نوع پوستی مناسب است؟", a: "این محصول برای انواع پوست طراحی شده و در صورت داشتن پوست حساس، پیشنهاد می‌شود ابتدا روی ناحیه کوچکی از پوست تست حساسیت انجام دهید." },
  { q: "آیا برای استفاده روزانه مناسب است؟", a: "بله، فرمولاسیون ملایم آن برای استفاده روزانه مناسب است. برای بهترین نتیجه طبق دستور روی بسته‌بندی استفاده کنید." },
  { q: "چه مدت روی پوست باقی می‌ماند؟", a: "ماندگاری محصول به نوع پوست و شرایط محیطی بستگی دارد؛ در حالت معمول تا پایان روز ماندگاری دارد." },
  { q: "آیا این محصول تست حیوانی دارد؟", a: "خیر، محصولات لومینا از برندهای معتبر و بدون تست حیوانی انتخاب می‌شوند." },
  { q: "چطور از اصل بودن محصول مطمئن شوم؟", a: "تمام محصولات لومینا با ضمانت اصالت کالا عرضه می‌شوند. در صورت مغایرت، کالا بازگردانده و وجه شما مسترد می‌شود." },
];

export function ProductAbout({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const brand = getBrand(product.brand);

  return (
    <section className="mt-8 space-y-3">
      <div className="rounded-[1.75rem] border border-line bg-surface p-4 shadow-card sm:p-6">
        <h2 className="flex items-center gap-2 text-[15px] font-bold text-ink sm:text-base">
          <Icon name="sparkles" size={18} className="text-strong" />
          درباره محصول
        </h2>

        <div className="prose-fa mt-3 max-w-4xl text-[12.5px]">
          <p>{product.summary}</p>
          <div className={open ? "block" : "hidden"}>
            <p>
              این محصول از برند <b>{brand?.name}</b> با فرمولاسیونی ملایم و مؤثر برای استفاده روزانه طراحی شده است.
              بافت سبک آن به‌سرعت جذب می‌شود و بدون ایجاد حس سنگینی، نتیجه‌ای طبیعی و یکدست به شما می‌دهد.
            </p>
            <h3>ویژگی‌های کلیدی</h3>
            <ul>
              <li>محصول اورجینال با ضمانت اصالت کالا</li>
              <li>مناسب استفاده روزانه و انواع پوست</li>
              <li>بسته‌بندی استاندارد و تاریخ انقضای معتبر</li>
              <li>ارسال سریع از انبار لومینا</li>
            </ul>
            <h3>نحوه استفاده</h3>
            <p>
              ابتدا پوست را با یک شوینده ملایم تمیز کنید. مقدار مناسبی از محصول را روی پوست یا موی خود بمالید و
              به آرامی ماساژ دهید. برای بهترین نتیجه، طبق دستور روی بسته‌بندی و به‌صورت منظم استفاده کنید.
            </p>
            {product.expiring && (
              <blockquote>
                تاریخ انقضای این محصول نزدیک است و به همین دلیل با تخفیف ویژه عرضه می‌شود؛ کیفیت محصول تا تاریخ
                درج‌شده تضمین می‌شود.
              </blockquote>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-2 flex items-center gap-1 text-[11px] font-medium text-strong hover:underline"
        >
          {open ? "مشاهده کمتر" : "مشاهده بیشتر"}
          <Icon name="chevronDown" size={13} className={`transition ${open ? "rotate-180" : ""}`} />
        </button>

        <div className="mt-5 border-t border-line pt-4">
          <h3 className="mb-3 flex items-center gap-2 text-[13px] font-bold text-ink">
            <Icon name="clock" size={16} className="text-subtle" />
            سوالات متداول
          </h3>
          <div className="space-y-2">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-surface2 px-4 py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[12px] font-medium text-ink">
                  {f.q}
                  <Icon name="chevronDown" size={15} className="shrink-0 text-subtle transition group-open:rotate-180" />
                </summary>
                <p className="mt-2 border-t border-line pt-2 text-[11px] leading-6 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-line bg-surface p-4 shadow-card sm:p-6">
        <h2 className="text-[15px] font-bold text-ink sm:text-base">مشخصات محصول</h2>
        <div className="mt-3 grid gap-x-8 sm:grid-cols-2">
          {(product.specs ?? []).map((s) => (
            <div key={s.label} className="flex items-center justify-between gap-4 border-b border-line py-2.5 text-[12px] last:border-0">
              <span className="text-subtle">{s.label}</span>
              <span className="font-medium text-ink">{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
