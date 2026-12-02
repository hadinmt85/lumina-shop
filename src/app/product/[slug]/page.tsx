import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGallery, ProductPurchase, ProductTabs } from "@/components/product/ProductClient";
import { Breadcrumb } from "@/components/home/HomeSections";
import { ProductCard } from "@/components/catalog/ProductCard";
import { SectionHead } from "@/components/ui/SectionHead";
import { categories, getProduct, products, relatedProducts, type CategoryNode } from "@/data/site";

function trail(href: string) {
  const parts = href.split("/").filter(Boolean);
  const root = categories.find((c) => c.slug === parts[0]);
  const out: { label: string; href?: string }[] = [{ label: "خانه", href: "/" }];
  if (!root) return out;
  let node: CategoryNode = root;
  out.push({ label: node.title, href: node.href });
  for (const part of parts.slice(1)) {
    const child: CategoryNode | undefined = node.children?.find((c) => c.slug === part);
    if (!child) break;
    out.push({ label: child.title, href: child.href });
    node = child;
  }
  return out;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "محصول یافت نشد" };
  return {
    title: p.name,
    description: p.summary,
    openGraph: { title: p.name, description: p.summary, images: [p.image] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = relatedProducts(product, 6);

  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[...trail(product.categoryHref), { label: product.name }]} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,430px)_1fr] lg:items-start lg:gap-7">
        <ProductGallery product={product} />
        <div className="min-w-0">
          <div className="rounded-[1.75rem] border border-line bg-surface p-4 shadow-card sm:p-5">
            <ProductPurchase product={product} />
          </div>

          {product.expiring && (
            <div className="mt-3 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-[11.5px] leading-5 text-amber-800 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-300">
              <IconAlert />
              <span>
                تاریخ انقضای این محصول <b>{product.specs?.find((s) => s.label === "تاریخ انقضا")?.value ?? "نزدیک است"}</b> است؛
                بنابراین با تخفیف ویژه عرضه می‌شود. کیفیت محصول تا تاریخ درج‌شده تضمین می‌شود.
              </span>
            </div>
          )}
        </div>
      </div>

      <ProductTabs product={product} />

      {related.length > 0 && (
        <section className="mt-8">
          <SectionHead
            title="پیشنهادات مشابه"
            subtitle="محصولاتی که مشتریان همراه این کالا خریداری می‌کنند"
            href={product.categoryHref}
            icon="sparkles"
            iconColor="#8b5cf6"
          />
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-6">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function IconAlert() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="mt-0.5 shrink-0" aria-hidden>
      <path d="M12 3 2.5 20h19L12 3Z" strokeLinejoin="round" />
      <path d="M12 9v5M12 17.5v.5" strokeLinecap="round" />
    </svg>
  );
}
