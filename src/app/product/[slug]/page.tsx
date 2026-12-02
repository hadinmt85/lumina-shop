import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { ProductAbout } from "@/components/product/ProductAbout";
import { ProductSuggestions } from "@/components/product/ProductSuggestions";
import { ProductReviews } from "@/components/product/ProductReviews";
import { Breadcrumb } from "@/components/home/HomeSections";
import { categories, getProduct, products, type CategoryNode } from "@/data/site";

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

  return (
    <div className="container-x py-4 pb-24 sm:py-6 lg:pb-6">
      <Breadcrumb items={[...trail(product.categoryHref), { label: product.name }]} />

      <div className="grid gap-5 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-start md:gap-6 lg:gap-8">
        <ProductGallery product={product} />
        <ProductInfo product={product} />
      </div>

      <ProductAbout product={product} />
      <ProductSuggestions product={product} />
      <ProductReviews product={product} />
    </div>
  );
}
