import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = { title: "سفارش ثبت شد" };

export default async function OrderSuccessPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code = "LR-000000" } = await searchParams;

  return (
    <div className="container-x py-8 sm:py-12">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card">
        <div className="relative bg-[var(--hero-grad)] px-6 py-8 text-center">
          <span className="animate-pop mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
            <Icon name="check" size={40} />
          </span>
          <h1 className="mt-4 text-xl font-bold text-ink sm:text-2xl">سفارش شما با موفقیت ثبت شد</h1>
          <p className="mt-1 text-xs text-ink/70 sm:text-sm">ممنون از خرید شما! همکاران ما به‌زودی سفارش را آماده می‌کنند.</p>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between rounded-2xl border border-line bg-surface2 px-4 py-3">
            <span className="text-[11px] text-muted">کد پیگیری سفارش</span>
            <span className="text-sm font-bold tracking-widest text-ink" dir="ltr">
              {code}
            </span>
          </div>

          <ol className="mt-5 space-y-0">
            {[
              { title: "ثبت سفارش", desc: "سفارش شما دریافت شد", done: true },
              { title: "پردازش و آماده‌سازی", desc: "بررسی موجودی و بسته‌بندی", done: false },
              { title: "تحویل به پست", desc: "ارسال به آدرس شما", done: false },
              { title: "تحویل نهایی", desc: "دریافت توسط گیرنده", done: false },
            ].map((s, i, arr) => (
              <li key={s.title} className="relative flex gap-3 pb-5 last:pb-0">
                {i < arr.length - 1 && <span className="absolute start-[11px] top-6 h-full w-px bg-line" />}
                <span
                  className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] ${
                    s.done ? "bg-emerald-500 text-white" : "border border-line bg-surface text-subtle"
                  }`}
                >
                  {s.done ? <Icon name="check" size={13} /> : (i + 1).toLocaleString("fa-IR")}
                </span>
                <span className="pt-0.5">
                  <span className={`block text-[12px] font-medium ${s.done ? "text-ink" : "text-muted"}`}>{s.title}</span>
                  <span className="block text-[10.5px] text-subtle">{s.desc}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Link href={`/track-order?code=${code}`} className="btn-primary flex-1 py-2.5 text-xs">
              پیگیری سفارش
            </Link>
            <Link href="/shop" className="btn-ghost flex-1 py-2.5 text-xs">
              ادامه خرید
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
