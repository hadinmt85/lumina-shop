import type { Metadata } from "next";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "وبلاگ",
  description: "جدیدترین مطالب لومینا — مقاله‌ها، راهنماها و اخبار زیبایی و مراقبت از پوست.",
};

export default function BlogPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "وبلاگ" }]} />
      <div className="mb-4 flex flex-col justify-between gap-3 rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:flex-row sm:items-center sm:p-5">
        <div>
          <h1 className="flex items-center gap-2 text-lg font-bold text-ink sm:text-2xl">
            <Icon name="eye" size={22} className="text-strong" />
            مجله زیبایی لومینا
          </h1>
          <p className="mt-1 text-[11px] leading-5 text-muted sm:text-xs">
            راهنماهای تخصصی تشخیص محصول اصل، مراقبت از پوست و مو و انتخاب هوشمندانه لوازم آرایشی
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 self-start rounded-full bg-brandsoft px-3 py-1.5 text-[11px] text-strong">
          <Icon name="sparkles" size={14} />
          هفته‌ای یک مقاله تازه
        </span>
      </div>
      <BlogGrid />
    </div>
  );
}
