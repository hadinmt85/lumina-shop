import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";
import { getPost, posts } from "@/data/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "مقاله یافت نشد" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.cover] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "وبلاگ", href: "/blog" }, { label: post.category }]} />

      <article className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-card">
          <div className="relative aspect-[16/7] overflow-hidden">
            <Image src={post.cover} alt={post.title} fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <span className="absolute start-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-ink backdrop-blur">
              {post.category}
            </span>
          </div>

          <div className="p-4 sm:p-6">
            <h1 className="text-xl font-bold leading-9 text-ink sm:text-2xl">{post.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 border-b border-line pb-3 text-[11px] text-subtle">
              <span className="flex items-center gap-1">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brandsoft text-brand">
                  <Icon name="user" size={14} />
                </span>
                {post.author}
              </span>
              <span className="flex items-center gap-1">
                <Icon name="clock" size={12} /> {post.readTime.toLocaleString("fa-IR")} دقیقه مطالعه
              </span>
              <span>{post.date}</span>
              <span className="ms-auto flex items-center gap-1.5">
                <a href="#" aria-label="اشتراک‌گذاری در تلگرام" className="grid h-7 w-7 place-items-center rounded-full bg-surface3 text-muted hover:text-strong">
                  <Icon name="telegram" size={13} />
                </a>
                <a href="#" aria-label="اشتراک‌گذاری در واتساپ" className="grid h-7 w-7 place-items-center rounded-full bg-surface3 text-muted hover:text-strong">
                  <Icon name="whatsapp" size={13} />
                </a>
                <a href="#" aria-label="اشتراک‌گذاری" className="grid h-7 w-7 place-items-center rounded-full bg-surface3 text-muted hover:text-strong">
                  <Icon name="external" size={13} />
                </a>
              </span>
            </div>

            <div className="prose-fa mt-4 text-[13.5px]" dangerouslySetInnerHTML={{ __html: post.body }} />

            <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl bg-brandsoft p-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-strong">
                  <Icon name="user" size={20} />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{post.author}</p>
                  <p className="text-[11px] text-muted">نویسنده مجله زیبایی لومینا</p>
                </div>
              </div>
              <Link href="/blog" className="btn-ghost py-2 text-xs">
                مقالات بیشتر
                <Icon name="chevronLeft" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="mx-auto mt-8 max-w-4xl">
        <h2 className="mb-3 text-base font-bold text-ink sm:text-lg">مقالات مرتبط</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {related.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={p.cover} alt={p.title} fill sizes="33vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-3">
                <p className="line-clamp-2 text-[12px] font-medium leading-6 text-ink group-hover:text-strong">{p.title}</p>
                <p className="mt-1 text-[10px] text-subtle">{p.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
