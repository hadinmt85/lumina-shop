import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ShopView } from "@/components/catalog/ShopView";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";
import { brands, getBrand, products } from "@/data/site";

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = getBrand(slug);
  if (!b) return { title: "برند یافت نشد" };
  return { title: `${b.name} (${b.nameEn})`, description: b.about };
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();
  const count = products.filter((p) => p.brand === brand.slug).length;

  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "برندها", href: "/brands" }, { label: brand.name }]} />

      <div className="mb-4 overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-card">
        <div className="relative flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="pointer-events-none absolute -end-10 -top-20 h-56 w-56 rounded-full bg-brand/10 blur-3xl" />
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-brandsoft text-2xl font-black text-strong">
            {brand.nameEn.slice(0, 1)}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-bold text-ink sm:text-2xl">{brand.name}</h1>
              <span className="rounded-full bg-surface2 px-2 py-0.5 text-[10px] uppercase tracking-wide text-subtle" dir="ltr">
                {brand.nameEn}
              </span>
            </div>
            <p className="mt-1 max-w-2xl text-[11.5px] leading-6 text-muted">{brand.about}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] text-muted">
              <span className="flex items-center gap-1 rounded-full bg-surface2 px-2 py-1">
                <Icon name="globe" size={12} /> {brand.origin ?? "بین‌المللی"}
              </span>
              <span className="flex items-center gap-1 rounded-full bg-surface2 px-2 py-1">
                <Icon name="package" size={12} /> {count.toLocaleString("fa-IR")} محصول
              </span>
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-emerald-700">
                <Icon name="shield" size={12} /> ضمانت اصالت
              </span>
            </div>
          </div>
        </div>
      </div>

      <ShopView key={brand.slug} lockedBrand={brand.slug} compactFilters />
    </div>
  );
}
