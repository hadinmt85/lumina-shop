"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { useStore } from "@/components/providers/StoreProvider";

export function LoginForm() {
  const router = useRouter();
  const { showToast } = useStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [method, setMethod] = useState<"password" | "otp">("password");
  const [step, setStep] = useState<"phone" | "code">("phone");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function finish(userName: string) {
    try {
      localStorage.setItem("laroje.user", JSON.stringify({ name: userName || "کاربر لومینا", phone }));
    } catch {}
    showToast("خوش آمدید!");
    router.push("/account");
  }

  function submitPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!/^09\d{9}$/.test(phone)) return setError("شماره موبایل معتبر وارد کنید");
    if (password.length < 4) return setError("رمز عبور باید حداقل ۴ کاراکتر باشد");
    if (mode === "register" && name.trim().length < 3) return setError("نام و نام خانوادگی را کامل وارد کنید");
    setError("");
    finish(mode === "register" ? name : "کاربر لومینا");
  }

  function sendOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!/^09\d{9}$/.test(phone)) return setError("شماره موبایل معتبر وارد کنید");
    setError("");
    setStep("code");
    showToast("کد تأیید به شماره شما ارسال شد (کد آزمایشی: ۱۲۳۴)", "info");
  }

  function verifyOtp(e: React.FormEvent) {
    e.preventDefault();
    if (code.length < 4) return setError("کد ۴ رقمی را وارد کنید");
    setError("");
    finish("کاربر لومینا");
  }

  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card md:grid-cols-2">
      {/* promo */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[var(--hero-grad)] p-6 md:flex">
        <div>
          <Logo className="text-[24px]" />
          <h2 className="mt-6 text-xl font-bold leading-9 text-ink">به خانواده لومینا خوش آمدید</h2>
          <p className="mt-2 text-[12px] leading-6 text-ink/70">
            با عضویت در لومینا از تخفیف‌های ویژه، پیشنهادهای اختصاصی و پیگیری آسان سفارش‌ها بهره‌مند شوید.
          </p>
          <ul className="mt-4 space-y-2 text-[11.5px] text-ink/80">
            {["۱۰٪ تخفیف اولین خرید با کد FIRST", "دسترسی به علاقه‌مندی‌ها در همه دستگاه‌ها", "اطلاع از تخفیف‌ها قبل از همه"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Icon name="check" size={14} className="text-emerald-600" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/50">
          <Image src="/img/banners/kiko.jpg" alt="محصولات لومینا" width={420} height={180} className="h-32 w-full object-cover" />
        </div>
      </div>

      {/* form */}
      <div className="p-5 sm:p-7">
        <div className="mb-4 flex rounded-full bg-surface2 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`flex-1 rounded-full py-2 text-[12px] font-medium transition ${mode === "login" ? "bg-surface text-ink shadow-sm" : "text-muted"}`}
          >
            ورود
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={`flex-1 rounded-full py-2 text-[12px] font-medium transition ${mode === "register" ? "bg-surface text-ink shadow-sm" : "text-muted"}`}
          >
            ثبت‌نام
          </button>
        </div>

        <h1 className="text-lg font-bold text-ink">{mode === "login" ? "ورود به حساب کاربری" : "ساخت حساب جدید"}</h1>
        <p className="mt-1 text-[11px] text-muted">
          {mode === "login" ? "برای ادامه، شماره موبایل خود را وارد کنید." : "در چند ثانیه حساب کاربری بسازید."}
        </p>

        {method === "otp" ? (
          step === "phone" ? (
            <form onSubmit={sendOtp} className="mt-4 space-y-3">
              <Field label="شماره موبایل">
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="۰۹۱۲۳۴۵۶۷۸۹" className="field h-11" dir="ltr" />
              </Field>
              {error && <p className="text-[11px] text-rose-500">{error}</p>}
              <button type="submit" className="btn-primary w-full py-3 text-sm">
                دریافت کد تأیید
              </button>
            </form>
          ) : (
            <form onSubmit={verifyOtp} className="mt-4 space-y-3">
              <div className="rounded-xl bg-emerald-50 px-3 py-2 text-[11px] text-emerald-700">
                کد تأیید به {phone} ارسال شد. کد آزمایشی: ۱۲۳۴
              </div>
              <Field label="کد تأیید ۴ رقمی">
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  placeholder="۱۲۳۴"
                  className="field h-11 text-center text-lg tracking-[0.6em]"
                  dir="ltr"
                />
              </Field>
              {error && <p className="text-[11px] text-rose-500">{error}</p>}
              <button type="submit" className="btn-primary w-full py-3 text-sm">
                تأیید و ورود
              </button>
              <button type="button" onClick={() => setStep("phone")} className="w-full text-[11px] text-muted hover:text-strong">
                ویرایش شماره موبایل
              </button>
            </form>
          )
        ) : (
          <form onSubmit={submitPassword} className="mt-4 space-y-3">
            {mode === "register" && (
              <Field label="نام و نام خانوادگی">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="مثلاً زهرا محمدی" className="field h-11" />
              </Field>
            )}
            <Field label="شماره موبایل">
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="۰۹۱۲۳۴۵۶۷۸۹" className="field h-11" dir="ltr" />
            </Field>
            <Field label="رمز عبور">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="field h-11"
                dir="ltr"
              />
            </Field>
            {error && <p className="text-[11px] text-rose-500">{error}</p>}
            <button type="submit" className="btn-primary w-full py-3 text-sm">
              {mode === "login" ? "ورود به حساب" : "ثبت‌نام"}
            </button>
          </form>
        )}

        <div className="my-4 flex items-center gap-2 text-[10px] text-subtle">
          <span className="h-px flex-1 bg-line" />
          یا
          <span className="h-px flex-1 bg-line" />
        </div>

        <button
          type="button"
          onClick={() => {
            setMethod((m) => (m === "otp" ? "password" : "otp"));
            setStep("phone");
            setError("");
          }}
          className="btn-ghost w-full py-2.5 text-xs"
        >
          <Icon name="phone" size={15} />
          {method === "otp" ? "ورود با رمز عبور" : "ورود با کد یکبار مصرف"}
        </button>

        <p className="mt-4 text-center text-[10.5px] text-subtle">
          با ورود یا ثبت‌نام،{" "}
          <Link href="/terms" className="text-strong hover:underline">
            قوانین و مقررات
          </Link>{" "}
          لومینا را می‌پذیرید.
        </p>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}
