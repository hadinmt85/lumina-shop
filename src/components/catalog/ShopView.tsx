"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { Rating } from "@/components/ui/Rating";
import { ProductCard } from "@/components/catalog/ProductCard";
import { useStore } from "@/components/providers/StoreProvider";
import { brands, categories, discountOf, getBrand, products as allProducts, type Product } from "@/data/site";
import { toman } from "@/lib/format";

type SortKey = "relevance" | "newest" | "cheapest" | "expensive" | "bestselling" | "discount";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "relevance", label: "پیشنهاد لومینا" },
  { value: "newest", label: "جدیدترین" },
  { value: "bestselling", label: "پرفروش‌ترین" },
  { value: "discount", label: "بیشترین تخفیف" },
  { value: "cheapest", label: "ارزان‌ترین" },
  { value: "expensive", label: "گران‌ترین" },
];

function matchesCategory(p: Product, href: string) {
  return p.categoryHref === href || p.categoryHref.startsWith(href + "/");
}

export function ShopView({
  initialSort = "relevance",
  initialQuery = "",
  lockedCategory,
  lockedBrand,
  title,
  compactFilters = false,
}: {
  initialSort?: SortKey;
  initialQuery?: string;
  lockedCategory?: string;
  lockedBrand?: string;
  title?: string;
  compactFilters?: boolean;
}) {
  const [sort, setSort] = useState<SortKey>(initialSort);
  const [cats, setCats] = useState<string[]>([]);
  const [brandSel, setBrandSel] = useState<string[]>([]);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const perPage = 12;

  const categoryGroups = useMemo(() => {
    if (lockedCategory) {
      const rootSlug = lockedCategory.replace(/^\/+/, "").split("/")[0];
      const root = categories.find((c) => c.slug === rootSlug);
      if (!root) return [];
      return (root.children ?? []).map((c) => ({
        href: c.href,
        title: c.title,
        children: (c.children ?? []).map((l) => ({ href: l.href, title: l.title })),
      }));
    }
    return categories.map((c) => ({
      href: c.href,
      title: c.title,
      children: (c.children ?? []).map((x) => ({ href: x.href, title: x.title })),
    }));
  }, [lockedCategory]);

  const categoryOptions = useMemo(
    () =>
      categoryGroups.flatMap((g) => [
        { href: g.href, title: g.title, depth: 0 },
        ...g.children.map((c) => ({ ...c, depth: 1 })),
      ]),
    [categoryGroups],
  );

  const brandOptions = useMemo(() => {
    if (lockedBrand) return [];
    return brands
      .map((b) => ({ ...b, count: allProducts.filter((p) => p.brand === b.slug).length }))
      .filter((b) => b.count > 0);
  }, [lockedBrand]);

  const filtered = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    let list = allProducts.filter((p) => {
      if (lockedBrand && p.brand !== lockedBrand) return false;
      if (lockedCategory && !matchesCategory(p, lockedCategory)) return false;
      if (q) {
        const hay = `${p.name} ${p.nameEn} ${getBrand(p.brand)?.name ?? ""} ${getBrand(p.brand)?.nameEn ?? ""} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (cats.length && !cats.some((href) => matchesCategory(p, href))) return false;
      if (brandSel.length && !brandSel.includes(p.brand)) return false;
      if (onlyDiscount && !p.oldPrice) return false;
      if (minPrice && p.price < Number(minPrice) * 1000) return false;
      if (maxPrice && p.price > Number(maxPrice) * 1000) return false;
      return true;
    });

    list = [...list].sort((a, b) => {
      switch (sort) {
        case "newest":
          return Number(b.isNew ?? false) - Number(a.isNew ?? false);
        case "cheapest":
          return a.price - b.price;
        case "expensive":
          return b.price - a.price;
        case "bestselling":
          return Number(b.bestseller ?? false) - Number(a.bestseller ?? false) || (b.reviews ?? 0) - (a.reviews ?? 0);
        case "discount":
          return discountOf(b) - discountOf(a);
        default:
          return Number(b.bestseller ?? false) - Number(a.bestseller ?? false);
      }
    });
    return list;
  }, [initialQuery, lockedBrand, lockedCategory, cats, brandSel, onlyDiscount, minPrice, maxPrice, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = Math.min(page, pageCount);
  const shown = filtered.slice((current - 1) * perPage, current * perPage);
  const activeCount = cats.length + brandSel.length + (onlyDiscount ? 1 : 0) + (minPrice ? 1 : 0) + (maxPrice ? 1 : 0);

  function reset() {
    setCats([]);
    setBrandSel([]);
    setOnlyDiscount(false);
    setMinPrice("");
    setMaxPrice("");
    setPage(1);
  }

  const filterPanel = (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-1.5 text-sm font-bold text-ink">
          <Icon name="filter" size={16} />
          فیلترها
        </h2>
        {activeCount > 0 && (
          <button type="button" onClick={reset} className="text-[11px] text-strong hover:underline">
            پاک کردن ({activeCount.toLocaleString("fa-IR")})
          </button>
        )}
      </div>

      {categoryGroups.length > 0 && (
        <div className="border-t border-line pt-4">
          <p className="mb-2 text-xs font-bold text-ink">دسته‌بندی</p>
          <div className={`pe-1 ${compactFilters ? "max-h-none" : "max-h-[22rem]"} space-y-3 overflow-y-auto`}>
            {categoryGroups.map((group) => {
              const groupActive = cats.includes(group.href);
              const groupCount = allProducts.filter((p) => matchesCategory(p, group.href)).length;
              return (
                <div key={group.href}>
                  <label
                    className={`flex cursor-pointer items-center gap-2 rounded-xl px-2.5 py-2 text-[12.5px] font-bold transition ${
                      groupActive ? "bg-brandsoft text-strong" : "bg-surface2/80 text-ink hover:bg-surface2"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={groupActive}
                      onChange={(e) => {
                        setCats((prev) => (e.target.checked ? [...prev, group.href] : prev.filter((x) => x !== group.href)));
                        setPage(1);
                      }}
                      className="h-3.5 w-3.5 accent-[#c20000]"
                    />
                    <span className="flex-1">{group.title}</span>
                    <span className="rounded-full bg-surface px-1.5 py-0.5 text-[9px] font-normal text-subtle">
                      {groupCount.toLocaleString("fa-IR")}
                    </span>
                  </label>

                  {group.children.length > 0 && (
                    <div className="ms-3 mt-1.5 space-y-1.5 border-s-2 border-line ps-3">
                      {group.children.map((child) => {
                        const childActive = cats.includes(child.href);
                        return (
                          <label
                            key={child.href}
                            className={`flex cursor-pointer items-center gap-2 text-[11.5px] transition ${
                              childActive ? "font-medium text-strong" : "text-muted hover:text-ink"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={childActive}
                              onChange={(e) => {
                                setCats((prev) => (e.target.checked ? [...prev, child.href] : prev.filter((x) => x !== child.href)));
                                setPage(1);
                              }}
                              className="h-3 w-3 accent-[#c20000]"
                            />
                            {child.title}
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {brandOptions.length > 0 && (
        <div className="border-t border-line pt-4">
          <p className="mb-2 text-xs font-bold text-ink">برند</p>
          <div className="max-h-52 space-y-1.5 overflow-y-auto pe-1">
            {brandOptions.map((b) => (
              <label key={b.slug} className="flex cursor-pointer items-center gap-2 text-[12px] text-muted hover:text-ink">
                <input
                  type="checkbox"
                  checked={brandSel.includes(b.slug)}
                  onChange={(e) => {
                    setBrandSel((prev) => (e.target.checked ? [...prev, b.slug] : prev.filter((x) => x !== b.slug)));
                    setPage(1);
                  }}
                  className="h-3.5 w-3.5 accent-[#c20000]"
                />
                <span className="flex-1">{b.name}</span>
                <span className="text-[10px] text-subtle">{b.count.toLocaleString("fa-IR")}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-line pt-4">
        <p className="mb-2 text-xs font-bold text-ink">محدوده قیمت (هزار تومان)</p>
        <div className="flex items-center gap-2">
          <input
            inputMode="numeric"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value.replace(/[^\d]/g, ""));
              setPage(1);
            }}
            placeholder="از"
            className="field h-9 px-2.5 text-[12px]"
          />
          <span className="text-subtle">—</span>
          <input
            inputMode="numeric"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value.replace(/[^\d]/g, ""));
              setPage(1);
            }}
            placeholder="تا"
            className="field h-9 px-2.5 text-[12px]"
          />
        </div>
      </div>

      <div className="border-t border-line pt-4">
        <button
          type="button"
          onClick={() => {
            setOnlyDiscount((v) => !v);
            setPage(1);
          }}
          className="flex w-full cursor-pointer items-center justify-between text-[12px] text-muted"
          aria-pressed={onlyDiscount}
        >
          <span>فقط کالاهای تخفیف‌دار</span>
          <span className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${onlyDiscount ? "bg-strong" : "bg-surface3"}`}>
            <span
              className={`absolute h-4 w-4 rounded-full bg-white shadow transition-all ${onlyDiscount ? "end-0.5" : "start-0.5"}`}
            />
          </span>
        </button>
      </div>

      <div className="rounded-2xl bg-brandsoft p-3">
        <p className="flex items-center gap-1.5 text-[11px] font-bold text-strong">
          <Icon name="shield" size={14} />
          خرید با ضمانت اصالت
        </p>
        <p className="mt-1 text-[10.5px] leading-5 text-muted">
          تمام محصولات لومینا اصل هستند و در صورت مغایرت، وجه شما بازگردانده می‌شود.
        </p>
      </div>
    </div>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[248px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-[120px] rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">{filterPanel}</div>
      </aside>

      <div className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-surface px-3 py-2.5 shadow-card">
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1.5 text-ink lg:hidden"
            >
              <Icon name="filter" size={14} />
              فیلترها
              {activeCount > 0 && <span className="rounded-full bg-strong px-1.5 text-[9px] text-white">{activeCount}</span>}
            </button>
            <span>
              <span className="font-bold text-ink">{filtered.length.toLocaleString("fa-IR")}</span> کالا
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Icon name="sort" size={14} className="pointer-events-none absolute end-2.5 top-1/2 -translate-y-1/2 text-subtle" />
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as SortKey);
                  setPage(1);
                }}
                className="h-8 appearance-none rounded-full border border-line bg-surface2 pe-8 ps-3 text-[11px] text-ink outline-none"
                aria-label="مرتب‌سازی"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="hidden items-center rounded-full border border-line bg-surface2 p-0.5 sm:flex">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="نمایش شبکه‌ای"
                className={`grid h-7 w-7 place-items-center rounded-full ${view === "grid" ? "bg-surface text-ink shadow-sm" : "text-subtle"}`}
              >
                <Icon name="grid" size={14} />
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="نمایش لیستی"
                className={`grid h-7 w-7 place-items-center rounded-full ${view === "list" ? "bg-surface text-ink shadow-sm" : "text-subtle"}`}
              >
                <Icon name="list" size={14} />
              </button>
            </div>
          </div>
        </div>

        {activeCount > 0 && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {cats.map((href) => (
              <button
                key={href}
                type="button"
                onClick={() => setCats((p) => p.filter((x) => x !== href))}
                className="flex items-center gap-1 rounded-full bg-brandsoft px-2.5 py-1 text-[10px] text-strong"
              >
                {categoryOptions.find((c) => c.href === href)?.title ?? href}
                <Icon name="close" size={11} />
              </button>
            ))}
            {brandSel.map((slug) => (
              <button
                key={slug}
                type="button"
                onClick={() => setBrandSel((p) => p.filter((x) => x !== slug))}
                className="flex items-center gap-1 rounded-full bg-brandsoft px-2.5 py-1 text-[10px] text-strong"
              >
                {getBrand(slug)?.name}
                <Icon name="close" size={11} />
              </button>
            ))}
            {onlyDiscount && (
              <button type="button" onClick={() => setOnlyDiscount(false)} className="flex items-center gap-1 rounded-full bg-brandsoft px-2.5 py-1 text-[10px] text-strong">
                تخفیف‌دار
                <Icon name="close" size={11} />
              </button>
            )}
          </div>
        )}

        {shown.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[1.5rem] border border-line bg-surface py-16 text-center shadow-card">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-surface3 text-subtle">
              <Icon name="search" size={26} />
            </span>
            <p className="mt-3 text-sm font-bold text-ink">محصولی با این فیلترها پیدا نشد</p>
            <p className="mt-1 text-xs text-muted">فیلترها را تغییر دهید یا همه را پاک کنید.</p>
            <button type="button" onClick={reset} className="btn-primary mt-4 px-4 py-2 text-xs">
              پاک کردن فیلترها
            </button>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 xl:grid-cols-4">
            {shown.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div className="space-y-2.5">
            {shown.map((p) => (
              <ListRow key={p.slug} product={p} />
            ))}
          </div>
        )}

        {pageCount > 1 && (
          <div className="mt-5 flex items-center justify-center gap-1.5">
            <button
              type="button"
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
              className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface text-ink disabled:opacity-40"
              aria-label="صفحه قبل"
            >
              <Icon name="chevronRight" size={15} />
            </button>
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i + 1)}
                className={`h-8 min-w-8 rounded-full px-2 text-xs font-medium transition ${
                  current === i + 1 ? "bg-strong text-white" : "border border-line bg-surface text-muted hover:text-ink"
                }`}
              >
                {(i + 1).toLocaleString("fa-IR")}
              </button>
            ))}
            <button
              type="button"
              disabled={current === pageCount}
              onClick={() => setPage(current + 1)}
              className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface text-ink disabled:opacity-40"
              aria-label="صفحه بعد"
            >
              <Icon name="chevronLeft" size={15} />
            </button>
          </div>
        )}
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[85] lg:hidden" role="dialog" aria-modal="true">
          <div className="overlay-in absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
          <div className="drawer-in absolute inset-y-0 end-0 w-[86%] max-w-[340px] overflow-y-auto bg-surface p-4 shadow-float">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-ink">فیلترها</h2>
              <button type="button" onClick={() => setFiltersOpen(false)} className="grid h-8 w-8 place-items-center rounded-full text-muted hover:bg-surface3" aria-label="بستن">
                <Icon name="close" size={18} />
              </button>
            </div>
            {filterPanel}
            <button type="button" onClick={() => setFiltersOpen(false)} className="btn-primary mt-4 w-full py-2.5 text-xs">
              نمایش {filtered.length.toLocaleString("fa-IR")} محصول
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ListRow({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const off = discountOf(product);
  return (
    <article className="flex gap-3 rounded-2xl border border-line bg-surface p-3 shadow-card">
      <Link href={`/product/${product.slug}`} className="grid h-28 w-28 shrink-0 place-items-center overflow-hidden rounded-xl bg-surface2">
        <Image src={product.image} alt={product.name} width={160} height={160} className="h-full w-full object-contain p-2" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center gap-1 text-[10px] text-subtle">
          <Link href={`/brand/${product.brand}`} className="hover:text-strong">
            {getBrand(product.brand)?.name}
          </Link>
          <span>|</span>
          <Link href={product.categoryHref} className="hover:text-strong">
            {product.category}
          </Link>
        </div>
        <Link href={`/product/${product.slug}`} className="mt-0.5 line-clamp-2 text-sm font-semibold text-ink hover:text-strong">
          {product.name}
        </Link>
        <Rating value={product.rating} count={product.reviews} size={12} />
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            {product.oldPrice && (
              <div className="flex items-center gap-1.5">
                <s className="text-[10px] text-subtle">{toman(product.oldPrice)}</s>
                <span className="rounded-full bg-brandsoft px-1.5 text-[9px] text-strong">{off.toLocaleString("fa-IR")}٪</span>
              </div>
            )}
            <div className="text-sm font-bold text-ink">
              {toman(product.price)} <span className="text-[10px] font-normal text-muted">تومان</span>
            </div>
          </div>
          <button type="button" onClick={() => addToCart(product.slug)} className="btn-primary px-3 py-2 text-[11px]">
            <Icon name="cart" size={14} />
            افزودن
          </button>
        </div>
      </div>
    </article>
  );
}
