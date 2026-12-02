import type { Metadata } from "next";
import { Breadcrumb } from "@/components/home/HomeSections";
import { ContactForm } from "@/components/contact/ContactForm";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "راه‌های ارتباط با فروشگاه اینترنتی لومینا.",
};

const items = [
  { icon: "phone" as const, title: "تماس تلفنی", value: "09120000000", href: "tel:09120000000", dir: "ltr" },
  { icon: "mail" as const, title: "ایمیل", value: "info@lumina.ir", href: "mailto:info@lumina.ir", dir: "ltr" },
  { icon: "mapPin" as const, title: "نشانی", value: "تهران، خیابان ولیعصر، پلاک ۱", href: "#", dir: "rtl" },
  { icon: "clock" as const, title: "ساعات پاسخگویی", value: "شنبه تا پنجشنبه، ۹ تا ۱۸", href: "#", dir: "rtl" },
];

export default function ContactPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "تماس با ما" }]} />
      <div className="mb-4 rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:p-5">
        <h1 className="text-lg font-bold text-ink sm:text-2xl">تماس با ما</h1>
        <p className="mt-1 text-[11.5px] leading-6 text-muted">
          سؤال، پیشنهاد یا انتقادی دارید؟ تیم پشتیبانی لومینا در کنار شماست. از راه‌های زیر با ما در ارتباط باشید.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_340px] lg:items-start">
        <ContactForm />

        <div className="space-y-2.5">
          {items.map((it) => (
            <a
              key={it.title}
              href={it.href}
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 shadow-card transition hover:border-brand/50"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brandsoft text-strong">
                <Icon name={it.icon} size={19} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10.5px] text-subtle">{it.title}</span>
                <span className="block truncate text-[12px] font-medium text-ink" dir={it.dir}>
                  {it.value}
                </span>
              </span>
            </a>
          ))}

          <div className="rounded-2xl border border-line bg-surface p-3 shadow-card">
            <p className="text-[11px] font-bold text-ink">ما را در شبکه‌های اجتماعی دنبال کنید</p>
            <div className="mt-2 flex gap-2">
              {[
                { icon: "instagram" as const, label: "اینستاگرام" },
                { icon: "telegram" as const, label: "تلگرام" },
                { icon: "whatsapp" as const, label: "واتساپ" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full bg-surface2 text-muted transition hover:bg-brandsoft hover:text-strong"
                >
                  <Icon name={s.icon} size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
