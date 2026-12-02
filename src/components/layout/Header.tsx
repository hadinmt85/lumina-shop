"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icons";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useStore } from "@/components/providers/StoreProvider";
import { brands, categories, products } from "@/data/site";
import { toman } from "@/lib/format";

const nav: { label: string; href: string; mega?: boolean }[] = [
  { label: "خانه", href: "/" },
  { label: "دسته‌بندی محصولات", href: "/shop", mega: true },
  { label: "برندها", href: "/brands" },
  { label: "وبلاگ", href: "/blog" },
  { label: "پیگیری سفارشات", href: "/track-order" },
];

const tickerItems: { icon: IconName; text: string; color: string }[] = [
  { icon: "gift", text: "خرید ۴ قسطی با ترب‌پی", color: "#38bdf8" },
  { icon: "card", text: "خرید ۴ قسطی با دیجی‌پی", color: "#f472b6" },
  { icon: "percent", text: "خرید ۴ قسطی با اسنپ‌پی", color: "#34d399" },
  { icon: "truck", text: "ارسال رایگان برای خرید بالای ۲ میلیون تومان", color: "#f59e0b" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, openCart } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (y > 260 && y > lastY.current + 6) setHidden(true);
      else if (y < lastY.current - 6) setHidden(false);
      lastY.current = y;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInput.current?.focus(), 60);
  }, [searchOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMegaOpen(false);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.brand.includes(q) ||
          p.category.includes(q),
      )
      .slice(0, 6);
  }, [query]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* announcement */}
      <div className="relative overflow-hidden border-b border-line bg-surface text-[12px] text-ink">
        <div className="container-x flex h-8 items-center justify-between gap-3">
          <div className="relative flex-1 overflow-hidden">
            <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
              {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
                <span key={i} className="flex items-center gap-1.5 text-muted">
                  <Icon name={item.icon} size={14} style={{ color: item.color }} />
                  {item.text}
                </span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a href="tel:09120000000" className="hidden items-center gap-1 text-muted hover:text-ink sm:flex" dir="ltr">
              <Icon name="phone" size={13} />
              09120000000
            </a>
            <ThemeToggle className="h-6 w-6 border-0 bg-transparent" />
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b border-line/70 bg-[var(--c-header)] backdrop-blur-xl transition-transform duration-300 ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "shadow-[0_6px_24px_-18px_rgba(0,0,0,0.35)]" : ""}`}
      >
        <div className="container-x">
          <div className="grid h-[58px] grid-cols-[1fr_auto_1fr] items-center gap-2 lg:flex lg:h-[64px] lg:gap-5">
            {/* mobile menu button */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="منو"
                className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-surface3"
              >
                <Icon name="menu" size={22} />
              </button>
            </div>

            {/* logo */}
            <Link href="/" className="flex items-center justify-center gap-2 lg:justify-start" aria-label="لومینا">
              <Logo className="text-[21px] lg:text-[23px]" />
            </Link>

            {/* desktop search */}
            <form onSubmit={submitSearch} className="hidden min-w-0 flex-1 lg:block">
              <div className="relative mx-auto max-w-2xl">
                <Icon name="search" size={18} className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-subtle" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setSearchOpen(true)}
                  placeholder="جستجوی محصول…"
                  className="h-10 w-full rounded-full border border-line bg-surface2 pe-11 ps-4 text-sm outline-none transition placeholder:text-subtle focus:border-brand focus:bg-surface focus:shadow-[0_0_0_4px_rgba(255,123,138,0.12)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="پاک کردن"
                    className="absolute start-2 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-subtle hover:bg-surface3"
                  >
                    <Icon name="close" size={13} />
                  </button>
                )}
              </div>
            </form>

            {/* actions */}
            <div className="flex items-center justify-end gap-1 lg:gap-1.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="جستجو"
                className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-surface3 lg:hidden"
              >
                <Icon name="search" size={21} />
              </button>

              <Link
                href="/login"
                className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm text-ink hover:bg-surface3 sm:flex"
              >
                <Icon name="user" size={19} />
                <span className="hidden lg:inline">ورود</span>
              </Link>

              <Link
                href="/wishlist"
                aria-label="علاقه‌مندی‌ها"
                className="relative hidden h-10 w-10 place-items-center rounded-full text-ink hover:bg-surface3 sm:grid"
              >
                <Icon name="heart" size={20} />
              </Link>

              <button
                type="button"
                onClick={openCart}
                aria-label="سبد خرید"
                className="relative grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-surface3"
              >
                <Icon name="cart" size={21} />
                {count > 0 && (
                  <span className="animate-pop absolute -top-0.5 start-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-strong px-1 text-[10px] font-bold text-white">
                    {count.toLocaleString("fa-IR")}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* desktop nav */}
          <nav className="hidden items-center gap-1 pb-2 lg:flex" aria-label="منوی اصلی">
            {nav.map((item) =>
              item.mega ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setMegaOpen((v) => !v)}
                    onFocus={() => setMegaOpen(true)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition ${
                      isActive(item.href) || megaOpen
                        ? "bg-brandsoft text-strong"
                        : "text-muted hover:bg-surface3 hover:text-ink"
                    }`}
                  >
                    <Icon name="grid" size={16} />
                    {item.label}
                    <Icon
                      name="chevronDown"
                      size={13}
                      className={`transition ${megaOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {megaOpen && <MegaMenu onClose={() => setMegaOpen(false)} />}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition ${
                    isActive(item.href) ? "bg-brandsoft text-strong" : "text-muted hover:bg-surface3 hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
            <span className="mx-2 h-4 w-px bg-line" />
            <Link
              href="/shop?sort=discount"
              className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium text-strong transition hover:bg-brandsoft"
            >
              <Icon name="fire" size={15} />
              تخفیفات ویژه
            </Link>
          </nav>
        </div>
      </header>

      {searchOpen && (
        <SearchOverlay
          query={query}
          setQuery={setQuery}
          results={results}
          onClose={() => setSearchOpen(false)}
          onSubmit={submitSearch}
          inputRef={searchInput}
        />
      )}

      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </>
  );
}

/* ------------------------------ mega menu ------------------------------ */
function MegaMenu({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="absolute start-0 top-full z-50 hidden w-[min(1100px,calc(100vw-2rem))] pt-2 lg:block"
      onMouseLeave={onClose}
    >
      <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-float">
        <div className="grid grid-cols-[1fr_240px]">
          <div className="grid grid-cols-4 gap-6 p-6">
            {categories.map((cat) => (
              <div key={cat.slug}>
                <Link
                  href={cat.href}
                  onClick={onClose}
                  className="mb-3 flex items-center gap-2 text-sm font-bold text-ink hover:text-strong"
                >
                  <span
                    className="grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold text-ink/70"
                    style={{ background: cat.tint }}
                  >
                    <Icon name="flower" size={14} />
                  </span>
                  {cat.title}
                </Link>
                <ul className="space-y-2 border-s border-line ps-3">
                  {cat.children?.map((child) => (
                    <li key={child.slug}>
                      <Link
                        href={child.href}
                        onClick={onClose}
                        className="block text-[13px] text-muted transition hover:text-strong"
                      >
                        {child.title}
                      </Link>
                      {child.children && (
                        <ul className="mt-1 space-y-1 ps-2">
                          {child.children.slice(0, 4).map((leaf) => (
                            <li key={leaf.slug}>
                              <Link
                                href={leaf.href}
                                onClick={onClose}
                                className="block text-[12px] text-subtle transition hover:text-strong"
                              >
                                {leaf.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="bg-brandsoft/60 p-5">
            <Link href="/shop?sort=discount" onClick={onClose} className="block overflow-hidden rounded-2xl">
              <Image
                src="/img/banners/kiko.jpg"
                alt="پیشنهاد ویژه کیکو میلانو"
                width={400}
                height={260}
                className="h-36 w-full object-cover transition duration-500 hover:scale-105"
              />
            </Link>
            <p className="mt-3 text-sm font-bold text-ink">پیشنهاد ویژه امروز</p>
            <p className="mt-1 text-xs leading-6 text-muted">تا ۵۰٪ تخفیف روی محصولات منتخب کیکو میلانو</p>
            <Link href="/shop?sort=discount" onClick={onClose} className="mt-3 flex items-center gap-1 text-xs font-semibold text-strong">
              مشاهده تخفیف‌ها
              <Icon name="chevronLeft" size={13} />
            </Link>
            <div className="mt-5 border-t border-line pt-4">
              <p className="mb-2 text-xs font-bold text-ink">برندهای محبوب</p>
              <div className="flex flex-wrap gap-1.5">
                {brands.slice(0, 6).map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brand/${b.slug}`}
                    onClick={onClose}
                    className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] text-muted hover:border-brand hover:text-strong"
                  >
                    {b.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ search overlay ------------------------------ */
function SearchOverlay({
  query,
  setQuery,
  results,
  onClose,
  onSubmit,
  inputRef,
}: {
  query: string;
  setQuery: (v: string) => void;
  results: typeof products;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <div className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div
        className="mx-auto w-full max-w-3xl rounded-b-[2rem] border border-t-0 border-line bg-surface p-4 shadow-float sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={onSubmit} className="relative">
          <Icon name="search" size={20} className="absolute end-4 top-1/2 -translate-y-1/2 text-subtle" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="نام محصول، برند یا دسته‌بندی را جستجو کنید…"
            className="h-12 w-full rounded-2xl border border-line bg-surface2 pe-12 ps-4 text-sm outline-none focus:border-brand focus:bg-surface"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="absolute start-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-subtle hover:bg-surface3"
          >
            <Icon name="close" size={16} />
          </button>
        </form>

        {results.length > 0 ? (
          <ul className="mt-3 max-h-[55vh] space-y-1 overflow-y-auto">
            {results.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/product/${p.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-surface3"
                >
                  <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-surface2">
                    <Image src={p.image} alt={p.name} width={80} height={80} className="h-full w-full object-contain" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-ink">{p.name}</span>
                    <span className="mt-0.5 block text-xs text-subtle">{p.category}</span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-ink">{toman(p.price)} تومان</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : query.trim() ? (
          <p className="px-2 py-10 text-center text-sm text-muted">نتیجه‌ای پیدا نشد. عبارت دیگری را امتحان کنید.</p>
        ) : (
          <div className="mt-5">
            <p className="mb-2 text-xs font-medium text-muted">جستجوهای پرطرفدار</p>
            <div className="flex flex-wrap gap-2">
              {["کرم ضد آفتاب", "سرم نیاسینامید", "رژگونه", "ریمل میبلین", "تونر کوزارکس", "ضد جوش"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setQuery(t)}
                  className="rounded-full border border-line bg-surface2 px-3 py-1.5 text-xs text-muted transition hover:border-brand hover:text-strong"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------ mobile menu ------------------------------ */
function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <aside
        className="flex h-full w-[86%] max-w-[360px] flex-col bg-surface shadow-float"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <Logo className="text-[21px]" />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="grid h-9 w-9 place-items-center rounded-full text-ink hover:bg-surface3"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <nav className="space-y-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-surface3"
              >
                {item.label}
                <Icon name="chevronLeft" size={16} className="text-subtle" />
              </Link>
            ))}
          </nav>

          <div className="mt-5 border-t border-line pt-4">
            <p className="mb-2 px-3 text-xs font-bold text-subtle">دسته‌بندی‌ها</p>
            {categories.map((cat) => (
              <details key={cat.slug} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-surface3">
                  <span className="flex items-center gap-2">
                    <Icon name="flower" size={15} className="text-brand" />
                    {cat.title}
                  </span>
                  <Icon name="chevronDown" size={15} className="text-subtle transition group-open:rotate-180" />
                </summary>
                <div className="pb-2 ps-6 pe-2">
                  <Link
                    href={cat.href}
                    onClick={onClose}
                    className="block py-1.5 text-[13px] text-muted hover:text-strong"
                  >
                    همه {cat.title}
                  </Link>
                  {cat.children?.map((child) => (
                    <div key={child.slug}>
                      <Link
                        href={child.href}
                        onClick={onClose}
                        className="block py-1.5 text-[13px] text-muted hover:text-strong"
                      >
                        {child.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-4 border-t border-line pt-4">
            <Link
              href="/wishlist"
              onClick={onClose}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-surface3"
            >
              <Icon name="heart" size={17} /> علاقه‌مندی‌ها
            </Link>
            <Link
              href="/login"
              onClick={onClose}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-surface3"
            >
              <Icon name="user" size={17} /> ورود / ثبت‌نام
            </Link>
          </div>
        </div>

        <div className="border-t border-line p-4">
          <a href="tel:09120000000" className="flex items-center justify-center gap-2 text-sm text-muted" dir="ltr">
            <Icon name="phone" size={15} />
            09120000000
          </a>
          <div className="mt-2 flex justify-center gap-2">
            <a href="#" aria-label="اینستاگرام" className="grid h-8 w-8 place-items-center rounded-full bg-surface3 text-muted">
              <Icon name="instagram" size={16} />
            </a>
            <a href="#" aria-label="تلگرام" className="grid h-8 w-8 place-items-center rounded-full bg-surface3 text-muted">
              <Icon name="telegram" size={16} />
            </a>
            <a href="#" aria-label="واتساپ" className="grid h-8 w-8 place-items-center rounded-full bg-surface3 text-muted">
              <Icon name="whatsapp" size={16} />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
