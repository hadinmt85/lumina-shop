import Link from "next/link";
import Image from "next/image";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ProductCarousel } from "@/components/catalog/ProductCarousel";
import { ProductCard } from "@/components/catalog/ProductCard";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icons";
import {
  BannerPair,
  BlogCards,
  BrandsGrid,
  CategoryCards,
  CategoryChips,
  PromoTrio,
  WideBanner,
} from "@/components/home/HomeSections";
import { products } from "@/data/site";

export default function HomePage() {
  const discounted = products.filter((p) => p.oldPrice);
  const newProducts = products.filter((p) => p.isNew).slice(0, 6);
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 8);

  return (
    <div className="container-x pb-4 pt-3 sm:pt-4">
      <Reveal>
        <HeroSlider />
        <h1 className="mt-4 text-center text-[15px] font-medium text-ink sm:text-xl lg:text-2xl">
          خرید بهترین لوازم آرایشی و بهداشتی اورجینال
        </h1>
      </Reveal>

      <Reveal className="mt-4">
        <CategoryCards />
      </Reveal>

      {/* special discounts */}
      <Reveal className="mt-8 sm:mt-10">
        <section className="rounded-[1.75rem] border border-line bg-[var(--hero-grad)] p-3 shadow-card sm:rounded-[2rem] sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-2xl bg-white/60 text-strong backdrop-blur">
                <Icon name="percent" size={19} />
              </span>
              <div>
                <h2 className="text-base font-bold text-ink sm:text-xl">تخفیفات ویژه</h2>
                <p className="text-[10px] text-ink/60 sm:text-xs">بهترین قیمت‌ها تا پایان هفته</p>
              </div>
            </div>
            <Link
              href="/shop?sort=discount"
              className="flex shrink-0 items-center gap-1 rounded-full border border-white/60 bg-white/70 px-3 py-1.5 text-[11px] font-medium text-ink backdrop-blur transition hover:bg-white sm:text-xs"
            >
              مشاهده همه
              <Icon name="chevronLeft" size={13} />
            </Link>
          </div>
          <ProductCarousel
            products={discounted}
            trailing={
              <Link href="/shop" className="group relative block h-full overflow-hidden rounded-[22px] border border-white/60 shadow-card">
                <Image
                  src="/img/banners/first-code-lumina.png"
                  alt="۱۰٪ تخفیف اولین خرید از لومینا با کد FIRST"
                  width={440}
                  height={560}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-1 rounded-full bg-white/90 px-3 py-2 text-[11px] font-semibold text-ink backdrop-blur">
                  دریافت کد تخفیف
                  <Icon name="chevronLeft" size={13} />
                </span>
              </Link>
            }
          />
        </section>
      </Reveal>

      {/* category chips */}
      <Reveal className="mt-8 sm:mt-10">
        <CategoryChips />
      </Reveal>

      <Reveal className="mt-8 sm:mt-10">
        <WideBanner href="/brand/cerita" image="/img/banners/cerita.png" alt="مراقبت تخصصی مو و پوست سریتا" />
      </Reveal>

      {/* new products */}
      <Reveal className="mt-8 sm:mt-10">
        <SectionHead
          title="جدیدترین محصولات"
          subtitle="تازه‌ترین محصولات اضافه‌شده به فروشگاه"
          href="/shop?sort=newest"
          icon="sparkles"
          iconColor="#3b82f6"
        />
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-6">
          {newProducts.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-8 sm:mt-10">
        <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
          <Link href="/brand/kiko-milano" className="group overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-card">
            <Image
              src="/img/banners/kiko.jpg"
              alt="زیبایی ایتالیایی با کیکو"
              width={800}
              height={300}
              className="aspect-[3/1] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          </Link>
          <Link href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="group overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-card">
            <Image
              src="/img/banners/instagram-lumina.png"
              alt="لومینا در اینستاگرام"
              width={800}
              height={300}
              className="aspect-[3/1] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          </Link>
        </div>
      </Reveal>

      {/* bestsellers */}
      <Reveal className="mt-8 sm:mt-10">
        <SectionHead
          title="همیشه پرفروش"
          subtitle="محبوب‌ترین انتخاب‌های مشتریان لومینا"
          href="/shop?sort=bestselling"
          icon="fire"
          iconColor="#f97316"
        />
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-6">
          {bestsellers.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-8 sm:mt-10">
        <BannerPair />
      </Reveal>

      {/* brands */}
      <Reveal className="mt-8 sm:mt-10">
        <SectionHead
          title="برندهای محبوب"
          subtitle="برندهای اورجینال با ضمانت اصالت کالا"
          href="/brands"
          linkLabel="همه برندها"
          icon="shield"
          iconColor="#10b981"
        />
        <BrandsGrid />
      </Reveal>

      {/* blog */}
      <Reveal className="mt-8 sm:mt-10">
        <SectionHead
          title="از وبلاگ"
          subtitle="راهنماها و مقالات تخصصی زیبایی و مراقبت"
          href="/blog"
          linkLabel="همه مقالات"
          icon="eye"
          iconColor="#8b5cf6"
        />
        <BlogCards />
      </Reveal>

      <Reveal className="mt-8 sm:mt-10">
        <PromoTrio />
      </Reveal>
    </div>
  );
}
