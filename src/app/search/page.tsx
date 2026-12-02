import type { Metadata } from "next";
import { ShopView } from "@/components/catalog/ShopView";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = { title: "جستجو" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "جستجو" }]} />
      <div className="mb-4 rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
        <h1 className="flex items-center gap-2 text-lg font-bold text-ink sm:text-2xl">
          <Icon name="search" size={22} className="text-strong" />
          نتیجه جستجو
        </h1>
        <p className="mt-1 text-[11.5px] text-muted">
          {q ? (
            <>
              نتایج برای عبارت <b className="text-ink">«{q}»</b>
            </>
          ) : (
            "عبارتی برای جستجو وارد کنید."
          )}
        </p>
      </div>
      <ShopView key={q} initialQuery={q} />
    </div>
  );
}
