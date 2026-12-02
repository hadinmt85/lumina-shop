"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { brands, products } from "@/data/site";

export function BrandsDirectory() {
  const [q, setQ] = useState("");
  const [letter, setLetter] = useState("همه");

  const letters = useMemo(() => {
    const set = new Set(brands.map((b) => b.nameEn.slice(0, 1).toUpperCase()));
    return ["همه", ...Array.from(set).sort()];
  }, []);

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    return brands
      .filter((b) => (letter === "همه" ? true : b.nameEn.toUpperCase().startsWith(letter)))
      .filter((b) => (query ? `${b.name} ${b.nameEn}`.toLowerCase().includes(query) : true));
  }, [q, letter]);

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-3 shadow-card sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Icon name="search" size={17} className="absolute end-3 top-1/2 -translate-y-1/2 text-subtle" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجوی برند…"
            className="field h-10 pe-10"
          />
        </div>
        <div className="no-scrollbar flex gap-1 overflow-x-auto">
          {letters.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLetter(l)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] transition ${
                letter === l ? "bg-strong text-white" : "bg-surface2 text-muted hover:text-ink"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface py-14 text-center text-sm text-muted">
          برندی با این مشخصات پیدا نشد.
        </div>
      ) : (
        <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
          {list.map((b, i) => {
            const count = products.filter((p) => p.brand === b.slug).length;
            return (
              <Link
                key={b.slug}
                href={`/brand/${b.slug}`}
                className="group flex items-start gap-3 rounded-[1.4rem] border border-line bg-surface p-3.5 shadow-card transition hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-float"
              >
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-lg font-black text-[#3a2f2b]"
                  style={{ background: ["#ffe3e6", "#e6efff", "#e8f7ef", "#fff2dd", "#f0e9ff", "#e7f6f6"][i % 6] }}
                >
                  {b.nameEn.slice(0, 1)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold text-ink">{b.name}</span>
                    <Icon name="chevronLeft" size={15} className="shrink-0 text-subtle transition group-hover:text-strong" />
                  </span>
                  <span className="block truncate text-[10px] uppercase tracking-wide text-subtle" dir="ltr">
                    {b.nameEn}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-[11px] leading-5 text-muted">{b.about}</span>
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-surface2 px-2 py-0.5 text-[9.5px] text-muted">
                    <Icon name="package" size={11} />
                    {count.toLocaleString("fa-IR")} محصول
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
