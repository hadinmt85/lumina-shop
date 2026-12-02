import type { Metadata } from "next";
import { ShopView } from "@/components/catalog/ShopView";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "فروشگاه",
  description: "خرید آنلاین لوازم آرایشی، مراقبت پوست، مو و بدن از برندهای اصل با ضمانت اصالت کالا.",
};

type SP = { sort?: string; q?: string };

export default async function ShopPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const sort = (sp.sort as "relevance" | "newest" | "cheapest" | "expensive" | "bestselling" | "discount") || "relevance";

  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "فروشگاه" }]} />

      <div className="mb-4 flex flex-col justify-between gap-3 overflow-hidden rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:flex-row sm:items-center sm:p-5">
        <div>
          <h1 className="text-lg font-bold text-ink sm:text-2xl">فروشگاه لومینا</h1>
          <p className="mt-1 text-[11px] text-muted sm:text-xs">
            {sp.q ? `نتایج جستجو برای «${sp.q}»` : "همه محصولات اورجینال آرایشی، بهداشتی، پوست و مو در یک‌جا"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[10px] text-muted">
          <span className="flex items-center gap-1 rounded-full bg-surface2 px-2.5 py-1.5">
            <Icon name="shield" size={13} className="text-emerald-500" /> ضمانت اصالت
          </span>
          <span className="flex items-center gap-1 rounded-full bg-surface2 px-2.5 py-1.5">
            <Icon name="truck" size={13} className="text-sky-500" /> ارسال سریع
          </span>
          <span className="flex items-center gap-1 rounded-full bg-surface2 px-2.5 py-1.5">
            <Icon name="refresh" size={13} className="text-violet-500" /> ۷ روز مهلت بازگشت
          </span>
        </div>
      </div>

      <ShopView initialSort={sort} initialQuery={sp.q ?? ""} />
    </div>
  );
}
