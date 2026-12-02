"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { useStore } from "@/components/providers/StoreProvider";

export function ContactForm() {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", subject: "", message: "" });
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (form.name.trim().length < 3 || form.message.trim().length < 10) {
      setError("نام و متن پیام را کامل وارد کنید.");
      return;
    }
    setError("");
    setSent(true);
    showToast("پیام شما ارسال شد. به‌زودی پاسخ می‌دهیم.");
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[1.5rem] border border-line bg-surface p-8 text-center shadow-card">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <Icon name="check" size={30} />
        </span>
        <h3 className="mt-3 text-base font-bold text-ink">پیام شما دریافت شد</h3>
        <p className="mt-1 text-xs text-muted">کارشناسان لومینا در اولین فرصت با شما تماس می‌گیرند.</p>
        <button type="button" onClick={() => setSent(false)} className="btn-ghost mt-4 px-4 py-2 text-xs">
          ارسال پیام جدید
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:p-5">
      <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
        <Icon name="mail" size={17} className="text-strong" />
        ارسال پیام
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-[11px] text-muted">نام و نام خانوادگی *</span>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field h-10" placeholder="نام شما" />
        </label>
        <label className="block">
          <span className="mb-1 block text-[11px] text-muted">شماره تماس</span>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="field h-10" placeholder="۰۹۱۲۳۴۵۶۷۸۹" dir="ltr" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-[11px] text-muted">موضوع</span>
          <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="field h-10" placeholder="موضوع پیام" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block text-[11px] text-muted">متن پیام *</span>
          <textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="field min-h-28 resize-y"
            placeholder="پیام خود را بنویسید…"
          />
        </label>
      </div>
      {error && <p className="mt-2 text-[11px] text-rose-500">{error}</p>}
      <button type="submit" className="btn-primary mt-3 w-full py-2.5 text-xs sm:w-auto sm:px-8">
        ارسال پیام
      </button>
    </form>
  );
}
