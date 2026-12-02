import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";

const shopLinks = [
  { label: "پیگیری سفارش", href: "/track-order" },
  { label: "قوانین و مقررات", href: "/terms" },
  { label: "حریم خصوصی", href: "/privacy" },
  { label: "فروشگاه", href: "/shop" },
];

const aboutLinks = [
  { label: "درباره ما", href: "/about" },
  { label: "برندها", href: "/brands" },
  { label: "بلاگ", href: "/blog" },
  { label: "تماس با ما", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface">
      <div className="container-x py-8 sm:py-10">
        {/* newsletter */}
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-[var(--hero-grad)] p-5 sm:p-7">
          <div className="pointer-events-none absolute -start-10 -top-10 h-40 w-40 rounded-full bg-white/30 blur-2xl" />
          <div className="relative flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                <Icon name="mail" size={20} className="text-strong" />
                عضویت در خبرنامه
              </h3>
              <p className="mt-1 text-xs text-ink/70 sm:text-sm">تازه‌ها و تخفیف‌های لومینا را اول از همه بدانید</p>
            </div>
            <NewsletterForm />
          </div>
        </div>

        {/* columns */}
        <div className="mt-9 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Logo className="text-[27px]" />
            <p className="mt-3 max-w-sm text-[12px] leading-6 text-muted">
              فروشگاه اینترنتی لومینا در سال ۱۳۹۸ فعالیت خود را در زمینهٔ فروش محصولات آرایشی، پوستی، مو و بدن با هدف
              تأمین بهترین و باکیفیت‌ترین محصولات از سراسر دنیا و تحویل سریع آن به مشتری آغاز کرده است.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="اینستاگرام"
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface2 text-muted transition hover:border-brand hover:text-strong"
              >
                <Icon name="instagram" size={17} />
              </a>
              <a href="#" aria-label="تلگرام" className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface2 text-muted transition hover:border-brand hover:text-strong">
                <Icon name="telegram" size={17} />
              </a>
              <a href="#" aria-label="واتساپ" className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface2 text-muted transition hover:border-brand hover:text-strong">
                <Icon name="whatsapp" size={17} />
              </a>
              <a
                href="tel:09120000000"
                className="flex items-center gap-1.5 rounded-full border border-line bg-surface2 px-3 py-2 text-[12px] text-muted transition hover:border-brand hover:text-strong"
                dir="ltr"
              >
                <Icon name="phone" size={14} />
                09120000000
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold text-ink">راهنمای خرید</h4>
            <ul className="space-y-2.5">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[12.5px] text-muted transition hover:text-strong">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold text-ink">لومینا</h4>
            <ul className="space-y-2.5">
              {aboutLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[12.5px] text-muted transition hover:text-strong">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-bold text-ink">اعتماد شما، اعتبار ما</h4>
            <div className="grid grid-cols-2 gap-2">
              <TrustBadge title="نماد اعتماد الکترونیکی" icon="shield" />
              <TrustBadge title="نشان ضمانت ترب" icon="check" />
              <Link href="https://www.zarinpal.com" target="_blank" className="grid place-items-center rounded-xl border border-line bg-surface2 p-2">
                <Image src="/img/brands/zarinpal.webp" alt="درگاه پرداخت امن زرین‌پال" width={72} height={36} className="h-9 w-auto object-contain" />
              </Link>
              <Link href="https://emalls.ir" target="_blank" className="grid place-items-center rounded-xl border border-line bg-surface2 p-2">
                <Image src="/img/brands/emalls.webp" alt="نشان اعتباری ایمالز" width={72} height={36} className="h-9 w-auto object-contain" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-4 text-[11px] text-subtle sm:flex-row">
          <p>© ۱۴۰۵ لومینا — تمامی حقوق محفوظ است</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Icon name="shield" size={13} />
              ضمانت اصالت کالا
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="truck" size={14} />
              ارسال سریع
            </span>
          </div>
          <a href="https://nextjs.org" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-ink">
            <span className="grid h-5 w-5 place-items-center rounded-md bg-surface3 text-[10px] font-black">N</span>
            قدرت گرفته از Next.js
          </a>
        </div>
      </div>
    </footer>
  );
}

function TrustBadge({ title, icon }: { title: string; icon: "shield" | "check" }) {
  return (
    <span className="flex flex-col items-center justify-center gap-1 rounded-xl border border-line bg-surface2 p-2 text-center">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-50 text-emerald-600">
        <Icon name={icon} size={17} />
      </span>
      <span className="text-[9.5px] leading-3 text-muted">{title}</span>
    </span>
  );
}
