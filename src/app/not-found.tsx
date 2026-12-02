import Link from "next/link";
import { Icon } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <div className="container-x py-16">
      <div className="mx-auto max-w-lg rounded-[2rem] border border-line bg-surface p-8 text-center shadow-card">
        <p className="text-6xl font-black text-brand">۴۰۴</p>
        <h1 className="mt-3 text-lg font-bold text-ink sm:text-xl">صفحه مورد نظر پیدا نشد</h1>
        <p className="mt-1 text-xs leading-6 text-muted">
          ممکن است آدرس را اشتباه وارد کرده باشید یا صفحه حذف شده باشد.
        </p>
        <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
          <Link href="/" className="btn-primary px-5 py-2.5 text-xs">
            <Icon name="home" size={15} />
            بازگشت به خانه
          </Link>
          <Link href="/shop" className="btn-ghost px-5 py-2.5 text-xs">
            مشاهده محصولات
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-1.5">
          {[
            { label: "فروشگاه", href: "/shop" },
            { label: "برندها", href: "/brands" },
            { label: "وبلاگ", href: "/blog" },
            { label: "پیگیری سفارش", href: "/track-order" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full bg-surface2 px-3 py-1.5 text-[10.5px] text-muted hover:text-strong">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
