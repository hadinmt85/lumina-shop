import type { Metadata } from "next";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = { title: "حریم خصوصی" };

const sections = [
  {
    title: "اطلاعاتی که جمع‌آوری می‌کنیم",
    text: "نام، شماره تماس، نشانی پستی و ایمیل شما برای پردازش سفارش و ارتباط با شما ذخیره می‌شود. اطلاعات پرداخت مستقیماً در درگاه بانکی پردازش می‌شود و در لومینا نگهداری نمی‌شود.",
  },
  {
    title: "نحوه استفاده از اطلاعات",
    text: "اطلاعات شما برای آماده‌سازی و ارسال سفارش، اطلاع‌رسانی وضعیت سفارش، پشتیبانی و ارائه پیشنهادهای مرتبط استفاده می‌شود.",
  },
  {
    title: "کوکی‌ها",
    text: "لومینا از کوکی و حافظه محلی مرورگر برای نگه‌داشتن سبد خرید، علاقه‌مندی‌ها و تم نمایشی استفاده می‌کند. می‌توانید کوکی‌ها را از تنظیمات مرورگر خود پاک کنید.",
  },
  {
    title: "اشتراک‌گذاری اطلاعات",
    text: "اطلاعات شما به‌جز در موارد لازم برای ارسال (شرکت پست) یا الزامات قانونی، در اختیار هیچ شخص ثالثی قرار نمی‌گیرد.",
  },
  {
    title: "امنیت",
    text: "ارتباط شما با لومینا از طریق پروتکل امن HTTPS انجام می‌شود و دسترسی به اطلاعات تنها برای کارشناسان مجاز امکان‌پذیر است.",
  },
  {
    title: "حقوق شما",
    text: "شما می‌توانید در هر زمان درخواست مشاهده، اصلاح یا حذف اطلاعات حساب خود را از طریق صفحه تماس با ما ثبت کنید.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "حریم خصوصی" }]} />
      <div className="mx-auto max-w-3xl">
        <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:p-6">
          <h1 className="flex items-center gap-2 text-lg font-bold text-ink sm:text-2xl">
            <Icon name="lock" size={22} className="text-strong" />
            حریم خصوصی
          </h1>
          <p className="mt-1 text-[11px] text-subtle">آخرین به‌روزرسانی: آذر ۱۴۰۵</p>
          <div className="prose-fa mt-4 text-[13px]">
            {sections.map((s) => (
              <div key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
