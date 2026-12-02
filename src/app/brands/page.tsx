import type { Metadata } from "next";
import { BrandsDirectory } from "@/components/catalog/BrandsDirectory";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "برندها",
  description: "همه برندهای اورجینال آرایشی و بهداشتی موجود در فروشگاه لومینا.",
};

export default function BrandsPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "برندها" }]} />
      <div className="mb-4 rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:p-5">
        <h1 className="flex items-center gap-2 text-lg font-bold text-ink sm:text-2xl">
          <Icon name="shield" size={22} className="text-strong" />
          برندهای لومینا
        </h1>
        <p className="mt-1 text-[11px] leading-5 text-muted sm:text-xs">
          بیش از {""}
          <b className="text-ink">۱۶ برند اورجینال</b> آرایشی، پوستی و بهداشتی با ضمانت اصالت کالا. برند مورد
          علاقه‌تان را انتخاب کنید.
        </p>
      </div>
      <BrandsDirectory />
    </div>
  );
}
