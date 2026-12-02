"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { useStore } from "@/components/providers/StoreProvider";
import { getProduct } from "@/data/site";
import { toman } from "@/lib/format";

const provinces = [
  "تهران", "اصفهان", "فارس", "خراسان رضوی", "آذربایجان شرقی", "آذربایجان غربی", "البرز", "گیلان", "مازندران",
  "خوزستان", "کرمان", "یزد", "قم", "مرکزی", "همدان", "کرمانشاه", "گلستان", "سیستان و بلوچستان", "هرمزگان",
  "بوشهر", "اردبیل", "زنجان", "قزوین", "لرستان", "کردستان", "چهارمحال و بختیاری", "کهگیلویه و بویراحمد",
  "سمنان", "خراسان شمالی", "خراسان جنوبی", "ایلام",
];

const steps = ["اطلاعات گیرنده", "روش ارسال و پرداخت", "بازبینی و ثبت"];

export function CheckoutView() {
  const { cart, subtotal, discount, shipping, total, coupon, clearCart, closeCart } = useStore();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [shipMethod, setShipMethod] = useState<"post" | "tipax">("post");
  const [payMethod, setPayMethod] = useState<"online" | "cod">("online");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    province: "تهران",
    city: "",
    address: "",
    postal: "",
    note: "",
  });

  useEffect(() => {
    closeCart();
  }, [closeCart]);

  const shipExtra = shipMethod === "tipax" ? 20000 : 0;
  const grand = total + shipExtra;

  function set(k: keyof typeof form, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 3) e.name = "نام و نام خانوادگی را کامل وارد کنید";
    if (!/^09\d{9}$/.test(form.phone.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))))
      e.phone = "شماره موبایل معتبر وارد کنید (مثال: ۰۹۱۲۳۴۵۶۷۸۹)";
    if (form.city.trim().length < 2) e.city = "نام شهر را وارد کنید";
    if (form.address.trim().length < 10) e.address = "نشانی کامل پستی را وارد کنید";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (step === 0 && !validate()) return;
    setStep((s) => Math.min(2, s + 1));
  }

  function placeOrder() {
    setSubmitting(true);
    const code = `LR-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      localStorage.setItem(
        "laroje.lastOrder",
        JSON.stringify({ code, total: grand, date: new Date().toISOString(), items: cart }),
      );
    } catch {}
    clearCart();
    setTimeout(() => {
      router.push(`/order-success?code=${code}`);
    }, 700);
  }

  if (cart.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-surface py-16 text-center shadow-card">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-surface3 text-subtle">
          <Icon name="cart" size={30} />
        </span>
        <p className="mt-3 text-sm font-bold text-ink">سبد خرید خالی است</p>
        <p className="mt-1 text-xs text-muted">برای تکمیل خرید ابتدا محصولی به سبد اضافه کنید.</p>
        <Link href="/shop" className="btn-primary mt-4 px-5 py-2.5 text-xs">
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_360px] lg:items-start">
      <div>
        {/* steps */}
        <ol className="mb-3 flex items-center gap-1 rounded-2xl border border-line bg-surface p-2 shadow-card">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-1 items-center gap-1.5">
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-bold ${
                  i < step ? "bg-emerald-500 text-white" : i === step ? "bg-strong text-white" : "bg-surface3 text-subtle"
                }`}
              >
                {i < step ? <Icon name="check" size={12} /> : (i + 1).toLocaleString("fa-IR")}
              </span>
              <span className={`truncate text-[10.5px] ${i === step ? "font-bold text-ink" : "text-subtle"}`}>{s}</span>
              {i < steps.length - 1 && <span className="mx-1 hidden h-px flex-1 bg-line sm:block" />}
            </li>
          ))}
        </ol>

        <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:p-5">
          {step === 0 && (
            <div>
              <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold text-ink">
                <Icon name="truck" size={17} className="text-strong" />
                اطلاعات گیرنده و نشانی
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="نام و نام خانوادگی" required error={errors.name}>
                  <input value={form.name} onChange={(e) => set("name", e.target.value)} className="field h-10" placeholder="مثلاً زهرا محمدی" />
                </Field>
                <Field label="شماره موبایل" required error={errors.phone}>
                  <input value={form.phone} onChange={(e) => set("phone", e.target.value)} className="field h-10" placeholder="۰۹۱۲۳۴۵۶۷۸۹" dir="ltr" />
                </Field>
                <Field label="استان" required>
                  <select value={form.province} onChange={(e) => set("province", e.target.value)} className="field h-10">
                    {provinces.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="شهر" required error={errors.city}>
                  <input value={form.city} onChange={(e) => set("city", e.target.value)} className="field h-10" placeholder="مثلاً تهران" />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="نشانی کامل پستی" required error={errors.address}>
                    <textarea
                      value={form.address}
                      onChange={(e) => set("address", e.target.value)}
                      className="field min-h-20 resize-y"
                      placeholder="خیابان، کوچه، پلاک، واحد…"
                    />
                  </Field>
                </div>
                <Field label="کد پستی">
                  <input value={form.postal} onChange={(e) => set("postal", e.target.value.replace(/\D/g, ""))} className="field h-10" placeholder="۱۰ رقم" dir="ltr" />
                </Field>
                <Field label="توضیحات سفارش">
                  <input value={form.note} onChange={(e) => set("note", e.target.value)} className="field h-10" placeholder="اختیاری" />
                </Field>
              </div>

              <button type="button" onClick={next} className="btn-primary mt-4 w-full py-3 text-sm sm:w-auto sm:px-8">
                ادامه و انتخاب روش ارسال
                <Icon name="arrowLeft" size={16} />
              </button>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold text-ink">
                <Icon name="card" size={17} className="text-strong" />
                روش ارسال و پرداخت
              </h2>

              <p className="mb-2 text-[11px] font-medium text-ink">روش ارسال</p>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  { key: "post" as const, title: "پست پیشتاز", desc: "ارسال به سراسر کشور، ۲ تا ۴ روز کاری", price: shipping === 0 ? "رایگان" : `${toman(shipping)} تومان` },
                  { key: "tipax" as const, title: "تیپاکس", desc: "تحویل سریع‌تر در شهرهای بزرگ", price: `${toman(shipping + 20000)} تومان` },
                ].map((m) => (
                  <label
                    key={m.key}
                    className={`flex cursor-pointer items-start gap-2 rounded-2xl border p-3 transition ${
                      shipMethod === m.key ? "border-brand bg-brandsoft/40" : "border-line bg-surface2 hover:border-brand/40"
                    }`}
                  >
                    <input type="radio" checked={shipMethod === m.key} onChange={() => setShipMethod(m.key)} className="mt-1 accent-[#c20000]" />
                    <span className="flex-1">
                      <span className="flex items-center justify-between gap-2 text-[12px] font-bold text-ink">
                        {m.title}
                        <span className="text-[11px] font-medium text-strong">{m.price}</span>
                      </span>
                      <span className="mt-0.5 block text-[10.5px] text-muted">{m.desc}</span>
                    </span>
                  </label>
                ))}
              </div>

              <p className="mb-2 mt-4 text-[11px] font-medium text-ink">روش پرداخت</p>
              <div className="grid gap-2">
                {[
                  { key: "online" as const, title: "پرداخت آنلاین (زرین‌پال)", desc: "پرداخت امن با تمام کارت‌های عضو شتاب", icon: "lock" as const },
                  { key: "cod" as const, title: "پرداخت در محل", desc: "پرداخت نقدی یا کارتخوان هنگام تحویل", icon: "truck" as const },
                ].map((m) => (
                  <label
                    key={m.key}
                    className={`flex cursor-pointer items-center gap-2 rounded-2xl border p-3 transition ${
                      payMethod === m.key ? "border-brand bg-brandsoft/40" : "border-line bg-surface2 hover:border-brand/40"
                    }`}
                  >
                    <input type="radio" checked={payMethod === m.key} onChange={() => setPayMethod(m.key)} className="accent-[#c20000]" />
                    <Icon name={m.icon} size={18} className="text-strong" />
                    <span className="flex-1">
                      <span className="block text-[12px] font-bold text-ink">{m.title}</span>
                      <span className="block text-[10.5px] text-muted">{m.desc}</span>
                    </span>
                  </label>
                ))}
              </div>

              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => setStep(0)} className="btn-ghost py-2.5 text-xs">
                  <Icon name="chevronRight" size={14} />
                  بازگشت
                </button>
                <button type="button" onClick={() => setStep(2)} className="btn-primary flex-1 py-2.5 text-xs sm:flex-none sm:px-8">
                  بازبینی سفارش
                  <Icon name="arrowLeft" size={15} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="mb-3 flex items-center gap-1.5 text-sm font-bold text-ink">
                <Icon name="check" size={17} className="text-strong" />
                بازبینی نهایی
              </h2>

              <div className="rounded-2xl border border-line bg-surface2 p-3 text-[12px]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-bold text-ink">{form.name}</p>
                    <p className="mt-1 text-[11px] leading-6 text-muted">
                      {form.province}، {form.city}، {form.address}
                    </p>
                    <p className="text-[11px] text-muted" dir="ltr">
                      {form.phone}
                    </p>
                  </div>
                  <button type="button" onClick={() => setStep(0)} className="text-[10px] text-strong hover:underline">
                    ویرایش
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 border-t border-line pt-2 text-[10.5px] text-muted">
                  <span className="rounded-full bg-surface px-2 py-0.5">{shipMethod === "post" ? "پست پیشتاز" : "تیپاکس"}</span>
                  <span className="rounded-full bg-surface px-2 py-0.5">{payMethod === "online" ? "پرداخت آنلاین" : "پرداخت در محل"}</span>
                  {coupon && <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700">کد {coupon}</span>}
                </div>
              </div>

              <ul className="mt-3 space-y-2">
                {cart.map((item) => {
                  const p = getProduct(item.slug);
                  if (!p) return null;
                  return (
                    <li key={item.slug + item.shade} className="flex items-center gap-2 rounded-xl border border-line p-2">
                      <Image src={p.image} alt={p.name} width={50} height={50} className="h-11 w-11 rounded-lg bg-surface2 object-contain" />
                      <span className="line-clamp-1 flex-1 text-[11.5px] text-muted">{p.name}</span>
                      <span className="text-[10px] text-subtle">×{item.qty.toLocaleString("fa-IR")}</span>
                      <span className="text-[11px] font-bold text-ink">{toman(p.price * item.qty)}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => setStep(1)} className="btn-ghost py-2.5 text-xs">
                  <Icon name="chevronRight" size={14} />
                  بازگشت
                </button>
                <button type="button" onClick={placeOrder} disabled={submitting} className="btn-primary flex-1 py-3 text-sm disabled:opacity-60">
                  {submitting ? "در حال ثبت سفارش…" : `پرداخت ${toman(grand)} تومان`}
                  {!submitting && <Icon name="lock" size={15} />}
                </button>
              </div>
              <p className="mt-2 text-center text-[10px] text-subtle">
                با ثبت سفارش، <Link href="/terms" className="text-strong hover:underline">قوانین و مقررات</Link> لومینا را می‌پذیرید.
              </p>
            </div>
          )}
        </div>
      </div>

      <aside className="lg:sticky lg:top-[124px]">
        <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
          <h2 className="mb-3 text-sm font-bold text-ink">خلاصه سفارش</h2>
          <ul className="max-h-64 space-y-2 overflow-y-auto pe-1">
            {cart.map((item) => {
              const p = getProduct(item.slug);
              if (!p) return null;
              return (
                <li key={item.slug + item.shade} className="flex items-center gap-2">
                  <Image src={p.image} alt={p.name} width={46} height={46} className="h-10 w-10 shrink-0 rounded-lg bg-surface2 object-contain" />
                  <span className="line-clamp-2 flex-1 text-[10.5px] leading-5 text-muted">{p.name}</span>
                  <span className="shrink-0 text-[10.5px] font-bold text-ink">
                    {toman(p.price * item.qty)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 space-y-1.5 border-t border-line pt-3 text-[11.5px]">
            <div className="flex justify-between text-muted">
              <span>جمع کالاها</span>
              <span className="text-ink">{toman(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-600">
                <span>تخفیف</span>
                <span>−{toman(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-muted">
              <span>ارسال</span>
              <span className={shipping + shipExtra === 0 ? "text-emerald-600" : "text-ink"}>
                {shipping + shipExtra === 0 ? "رایگان" : toman(shipping + shipExtra)}
              </span>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-sm font-bold text-ink">
              <span>مبلغ نهایی</span>
              <span>
                {toman(grand)} <span className="text-[9px] font-normal text-muted">تومان</span>
              </span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-3 rounded-xl bg-surface2 py-2 text-[10px] text-muted">
            <span className="flex items-center gap-1">
              <Icon name="shield" size={12} className="text-emerald-500" /> ضمانت اصالت
            </span>
            <span className="flex items-center gap-1">
              <Icon name="lock" size={12} className="text-violet-500" /> پرداخت امن
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center gap-0.5 text-[11px] font-medium text-ink">
        {label}
        {required && <span className="text-strong">*</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-[10px] text-rose-500">{error}</span>}
    </label>
  );
}
