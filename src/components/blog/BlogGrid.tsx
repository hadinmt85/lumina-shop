"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { posts } from "@/data/site";

const cats = ["همه", "آرایشی و زیبایی", "مراقبت از پوست", "محصولات بهداشتی"];

export function BlogGrid() {
  const [cat, setCat] = useState("همه");

  const list = useMemo(() => (cat === "همه" ? posts : posts.filter((p) => p.category === cat)), [cat]);

  return (
    <>
      <div className="no-scrollbar mb-4 flex gap-1.5 overflow-x-auto">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`shrink-0 rounded-full px-3.5 py-2 text-[11px] transition ${
              cat === c ? "bg-strong text-white shadow-sm" : "border border-line bg-surface text-muted hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="rounded-2xl border border-line bg-surface py-14 text-center text-sm text-muted">مقاله‌ای در این دسته پیدا نشد.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-card transition hover:-translate-y-1 hover:shadow-float ${
                i === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <div className={`relative overflow-hidden ${i === 0 ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
                <Image
                  src={post.cover}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute start-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[10px] text-white backdrop-blur">
                  {post.category}
                </span>
              </div>
              <div className="p-3.5">
                <h3 className={`font-bold leading-7 text-ink transition group-hover:text-strong ${i === 0 ? "text-base sm:text-lg" : "line-clamp-2 text-[13px]"}`}>
                  {post.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-6 text-muted">{post.excerpt}</p>
                <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2.5 text-[10px] text-subtle">
                  <span className="flex items-center gap-1">
                    <Icon name="user" size={12} /> {post.author}
                  </span>
                  <span className="flex items-center gap-2">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-0.5">
                      <Icon name="clock" size={11} /> {post.readTime.toLocaleString("fa-IR")} دقیقه
                    </span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
