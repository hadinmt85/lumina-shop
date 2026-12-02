import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "درباره ما",
  description: "داستان لومینا؛ فروشگاه اینترنتی لوازم آرایشی و بهداشتی اورجینال از سال ۱۳۹۸.",
};

export default function AboutPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "درباره ما" }]} />

      <section className="relative overflow-hidden rounded-[2rem] border border-line bg-[var(--hero-grad)] p-5 sm:p-8">
        <div className="pointer-events-none absolute -end-16 -top-16 h-64 w-64 rounded-full bg-white/40 blur-3xl" />
        <div className="relative grid items-center gap-6 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-[11px] text-ink backdrop-blur">
              <Icon name="heart" size={13} className="text-strong" /> از سال ۱۳۹۸ در کنار شما
            </span>
            <h1 className="mt-3 text-xl font-bold leading-9 text-ink sm:text-3xl">درباره لومینا</h1>
            <p className="mt-2 text-[12px] leading-7 text-ink/75 sm:text-[13px]">
              فروشگاه اینترنتی لومینا در سال ۱۳۹۸ فعالیت خود را در زمینهٔ فروش محصولات آرایشی، پوستی، مو و بدن با
              هدف تأمین بهترین و باکیفیت‌ترین محصولات از سراسر دنیا و تحویل سریع آن به مشتری آغاز کرده است.
            </p>
            <p className="mt-2 text-[12px] leading-7 text-ink/75 sm:text-[13px]">
              ما باور داریم زیبایی زمانی ارزشمند است که با اطمینان همراه باشد؛ به همین دلیل تمام محصولات با
              ضمانت اصالت کالا عرضه می‌شوند و تیم پشتیبانی لومینا در همه مراحل خرید همراه شماست.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/shop" className="btn-primary px-5 py-2.5 text-xs">
                مشاهده محصولات
              </Link>
              <Link href="/contact" className="btn-ghost px-5 py-2.5 text-xs">
                تماس با ما
              </Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-[1.5rem] border border-white/60 shadow-card">
            <Image src="/img/banners/kiko.jpg" alt="محصولات لومینا" width={720} height={400} className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          { value: "۷+", label: "سال تجربه", icon: "clock" as const },
          { value: "۱۰۰٪", label: "ضمانت اصالت", icon: "shield" as const },
          { value: "+۲۰", label: "برند اورجینال", icon: "sparkles" as const },
          { value: "+۵۰هزار", label: "سفارش موفق", icon: "package" as const },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-surface p-4 text-center shadow-card">
            <Icon name={s.icon} size={20} className="mx-auto text-strong" />
            <p className="mt-2 text-lg font-bold text-ink">{s.value}</p>
            <p className="text-[10.5px] text-muted">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-4 grid gap-2.5 sm:grid-cols-3">
        {[
          { title: "تضمین اصالت", desc: "همه محصولات از نمایندگی‌های معتبر تأمین می‌شوند و با ضمانت اصالت عرضه می‌شوند.", icon: "shield" as const },
          { title: "ارسال سریع", desc: "سفارش‌ها ظرف ۱ تا ۳ روز کاری بسته‌بندی و به سراسر کشور ارسال می‌شوند.", icon: "truck" as const },
          { title: "پشتیبانی واقعی", desc: "کارشناسان ما پیش، حین و پس از خرید پاسخگوی سؤال‌های شما هستند.", icon: "phone" as const },
        ].map((c) => (
          <div key={c.title} className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brandsoft text-strong">
              <Icon name={c.icon} size={20} />
            </span>
            <h2 className="mt-3 text-sm font-bold text-ink">{c.title}</h2>
            <p className="mt-1 text-[11.5px] leading-6 text-muted">{c.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
