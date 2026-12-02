"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { useStore } from "@/components/providers/StoreProvider";
import { toman } from "@/lib/format";

export function TrackOrder({ initialCode = "" }: { initialCode?: string }) {
  const { showToast } = useStore();
  const [code, setCode] = useState(initialCode);
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState<null | { code: string; status: number }>(
    initialCode ? { code: initialCode, status: 2 } : null,
  );

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (code.trim().length < 4) {
      showToast("کد پیگیری معتبر وارد کنید", "error");
      return;
    }
    setResult({ code: code.trim().toUpperCase(), status: 2 });
    showToast("وضعیت سفارش دریافت شد");
  }

  const steps = [
    { title: "ثبت سفارش", date: "۱۴۰۵/۰۹/۱۰ - ۱۴:۳۲", desc: "سفارش شما با موفقیت ثبت شد." },
    { title: "پردازش و آماده‌سازی", date: "۱۴۰۵/۰۹/۱۰ - ۱۷:۰۵", desc: "سفارش در انبار لومینا بسته‌بندی شد." },
    { title: "تحویل به شرکت پست", date: "۱۴۰۵/۰۹/۱۱ - ۰۹:۲۰", desc: "کد رهگیری پستی: ۲۴۵۶۷۸۹۰۱۲۳" },
    { title: "تحویل به گیرنده", date: "در انتظار", desc: "پس از تحویل، وضعیت به‌روزرسانی می‌شود." },
  ];

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:p-6">
        <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
          <Icon name="package" size={18} className="text-strong" />
          پیگیری سفارش
        </h2>
        <p className="mt-1 text-[11px] text-muted">کد پیگیری سفارش و شماره موبایل خود را وارد کنید.</p>

        <form onSubmit={submit} className="mt-4 grid gap-2.5 sm:grid-cols-[1fr_1fr_auto]">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="کد پیگیری (مثلاً LR-123456)"
            className="field h-10"
            dir="ltr"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="شماره موبایل"
            className="field h-10"
            dir="ltr"
          />
          <button type="submit" className="btn-primary h-10 px-5 text-xs">
            پیگیری
          </button>
        </form>
      </div>

      {result && (
        <div className="mt-3 rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <div>
              <p className="text-[10.5px] text-subtle">کد سفارش</p>
              <p className="text-sm font-bold text-ink" dir="ltr">
                {result.code}
              </p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-sky-50 px-3 py-1.5 text-[10.5px] font-medium text-sky-700">
              <Icon name="truck" size={13} />
              در حال ارسال
            </span>
          </div>

          <ol className="mt-4">
            {steps.map((s, i) => {
              const done = i < result.status;
              const current = i === result.status;
              return (
                <li key={s.title} className="relative flex gap-3 pb-5 last:pb-0">
                  {i < steps.length - 1 && <span className="absolute start-[13px] top-7 h-full w-px bg-line" />}
                  <span
                    className={`relative z-10 mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[10px] ${
                      done ? "bg-emerald-500 text-white" : current ? "bg-sky-500 text-white" : "border border-line bg-surface text-subtle"
                    }`}
                  >
                    {done ? <Icon name="check" size={14} /> : current ? <Icon name="truck" size={13} /> : (i + 1).toLocaleString("fa-IR")}
                  </span>
                  <div className="pt-0.5">
                    <p className={`text-[12px] font-medium ${done || current ? "text-ink" : "text-muted"}`}>{s.title}</p>
                    <p className="mt-0.5 text-[10.5px] text-subtle">{s.desc}</p>
                    <p className="mt-0.5 text-[10px] text-subtle">{s.date}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-surface2 p-3">
            <div className="text-[11px] text-muted">
              مبلغ سفارش: <b className="text-ink">{toman(1240000)} تومان</b>
            </div>
            <a href="tel:09120000000" className="flex items-center gap-1 text-[11px] text-strong">
              <Icon name="phone" size={13} /> تماس با پشتیبانی
            </a>
          </div>
        </div>
      )}

      <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
        {[
          { icon: "shield" as const, title: "ضمانت اصالت", desc: "کالای اورجینال" },
          { icon: "truck" as const, title: "ارسال سریع", desc: "۱ تا ۳ روز کاری" },
          { icon: "refresh" as const, title: "بازگشت آسان", desc: "تا ۷ روز" },
        ].map((f) => (
          <div key={f.title} className="flex items-center gap-2 rounded-2xl border border-line bg-surface p-3 shadow-card">
            <Icon name={f.icon} size={20} className="text-strong" />
            <div>
              <p className="text-[11.5px] font-medium text-ink">{f.title}</p>
              <p className="text-[10px] text-subtle">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
