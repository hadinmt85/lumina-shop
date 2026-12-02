import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icons";
import { brands, categories, categoryChips, posts } from "@/data/site";

export function CategoryCards() {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
      {categories.map((cat) => (
        <Link
          key={cat.slug}
          href={cat.href}
          className="group relative block overflow-hidden rounded-[1.4rem] border border-line bg-surface shadow-card sm:rounded-[1.75rem]"
        >
          <div className="aspect-[16/9] overflow-hidden">
            <Image
              src={cat.image!}
              alt={cat.title}
              width={640}
              height={360}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <span className="absolute bottom-2 start-2 grid h-7 w-7 place-items-center rounded-full bg-white/80 text-ink opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100">
            <Icon name="chevronLeft" size={14} />
          </span>
        </Link>
      ))}
    </div>
  );
}

export function CategoryChips() {
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:justify-between sm:gap-1 sm:px-0">
      {categoryChips.map((c) => (
        <Link key={c.href + c.title} href={c.href} className="group flex w-[68px] shrink-0 flex-col items-center gap-2 sm:w-auto sm:flex-1">
          <span className="grid h-[62px] w-[62px] place-items-center overflow-hidden rounded-full border border-line bg-surface p-1 shadow-card transition group-hover:border-brand sm:h-[68px] sm:w-[68px]">
            <span className="h-full w-full overflow-hidden rounded-full bg-surface2">
              <Image src={c.image} alt={c.title} width={140} height={140} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
            </span>
          </span>
          <span className="text-center text-[10.5px] leading-4 text-muted transition group-hover:text-strong sm:text-[11px]">
            {c.title}
          </span>
        </Link>
      ))}
    </div>
  );
}

export function WideBanner({
  href,
  image,
  alt,
  className = "",
}: {
  href: string;
  image: string;
  alt: string;
  className?: string;
}) {
  return (
    <Link href={href} className={`group block overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-card ${className}`}>
      <Image
        src={image}
        alt={alt}
        width={1400}
        height={420}
        className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]"
      />
    </Link>
  );
}

export function BannerPair() {
  const items = [
    { href: "/cosmetic/lip-makeup", image: "/img/banners/lips.jpg", alt: "آرایش لب در لومینا" },
    { href: "/skin/skin-care/moisturizing-and-hydrating", image: "/img/banners/hydration.jpg", alt: "آبرسان و مرطوب‌کننده پوست" },
  ];
  return (
    <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
      {items.map((b) => (
        <Link key={b.href} href={b.href} className="group overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-card">
          <Image
            src={b.image}
            alt={b.alt}
            width={720}
            height={400}
            className="aspect-[16/8.5] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          />
        </Link>
      ))}
    </div>
  );
}

export function PromoTrio() {
  const items = [
    { href: "/brand/sheglam", image: "/img/banners/sheglam.png", alt: "ابزارهای حالت‌دهی مو شیگلم" },
    { href: "/brand/cerita", image: "/img/banners/cerita.png", alt: "مراقبت تخصصی مو و پوست سریتا" },
    { href: "/brand/numbuzin", image: "/img/banners/anua.png", alt: "محصولات آنوا" },
  ];
  return (
    <div className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
      {items.map((b) => (
        <Link key={b.href} href={b.href} className="group overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          <Image
            src={b.image}
            alt={b.alt}
            width={620}
            height={180}
            className="aspect-[3.6/1] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          />
        </Link>
      ))}
    </div>
  );
}

export function BrandsGrid({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
      {brands.slice(0, count).map((b, i) => (
        <Link
          key={b.slug}
          href={`/brand/${b.slug}`}
          className="group flex items-center justify-between gap-2 rounded-2xl border border-line bg-surface px-3.5 py-3 shadow-card transition hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-float"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[13px] font-bold text-[#3a2f2b]"
              style={{ background: ["#ffe3e6", "#e6efff", "#e8f7ef", "#fff2dd", "#f0e9ff", "#e7f6f6"][i % 6] }}
            >
              {b.nameEn.slice(0, 1)}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold text-ink">{b.name}</span>
              <span className="block truncate text-[10px] uppercase tracking-wide text-subtle" dir="ltr">
                {b.nameEn}
              </span>
            </span>
          </span>
          <Icon name="chevronLeft" size={15} className="shrink-0 text-subtle transition group-hover:text-strong" />
        </Link>
      ))}
    </div>
  );
}

export function BlogCards({ count = 4 }: { count?: number }) {
  return (
    <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
      {posts.slice(0, count).map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="group relative block overflow-hidden rounded-[1.5rem] border border-line bg-ink shadow-card"
        >
          <Image
            src={post.cover}
            alt={post.title}
            width={600}
            height={620}
            className="aspect-[4/4.4] w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/5" />
          <div className="absolute inset-x-0 top-0 flex justify-start p-3">
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] text-white backdrop-blur">
              {post.category}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-3.5">
            <h3 className="line-clamp-3 text-[13px] font-bold leading-6 text-white">{post.title}</h3>
            <div className="mt-2 flex items-center justify-between text-[10px] text-white/70">
              <span>{post.author}</span>
              <span>{post.readTime.toLocaleString("fa-IR")} دقیقه</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="mb-4 flex flex-wrap items-center gap-1 text-[11px] text-subtle">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1">
          {it.href ? (
            <Link href={it.href} className="hover:text-strong">
              {it.label}
            </Link>
          ) : (
            <span className="text-muted">{it.label}</span>
          )}
          {i < items.length - 1 && <Icon name="chevronLeft" size={11} />}
        </span>
      ))}
    </nav>
  );
}
