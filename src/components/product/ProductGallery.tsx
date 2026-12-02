"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { discountOf, type Product } from "@/data/site";

export function ProductGallery({ product }: { product: Product }) {
  const images = product.images?.length ? product.images : [product.image];
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState(false);
  const off = discountOf(product);

  function move(dir: number) {
    setIdx((i) => (i + dir + images.length) % images.length);
  }

  return (
    <div className="min-w-0 md:sticky md:top-[124px]">
      <div className="rounded-[1.75rem] border border-line bg-surface p-2 shadow-card">
        <div className="relative aspect-square overflow-hidden rounded-[1.4rem] bg-surface2">
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="block h-full w-full cursor-zoom-in"
            aria-label="بزرگ‌نمایی تصویر"
          >
            <Image
              key={images[idx]}
              src={images[idx]}
              alt={product.name}
              width={900}
              height={900}
              priority
              className="h-full w-full object-contain p-5 transition duration-500 hover:scale-[1.03] sm:p-8"
            />
          </button>

          {off > 0 && (
            <span className="absolute start-3 top-3 rounded-lg bg-[#e11d48] px-2 py-1 text-[11px] font-bold text-white shadow">
              {off.toLocaleString("fa-IR")}٪
            </span>
          )}

          <span className="absolute end-3 top-3 rounded-full bg-surface/85 px-2.5 py-1 text-[10px] font-medium text-muted shadow-sm backdrop-blur">
            {(idx + 1).toLocaleString("fa-IR")}/{(images.length).toLocaleString("fa-IR")}
          </span>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="تصویر بعدی"
                className="absolute bottom-3 end-3 grid h-8 w-8 place-items-center rounded-full border border-line bg-surface/90 text-[#1b1b1b] shadow-sm transition hover:bg-surface"
              >
                <Icon name="chevronLeft" size={16} />
              </button>
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="تصویر قبلی"
                className="absolute bottom-3 start-3 grid h-8 w-8 place-items-center rounded-full border border-line bg-surface/90 text-[#1b1b1b] shadow-sm transition hover:bg-surface"
              >
                <Icon name="chevronRight" size={16} />
              </button>
            </>
          )}

          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-surface/80 px-2 py-1 text-[9px] text-subtle backdrop-blur">
            <Icon name="zoom" size={12} className="inline" /> بزرگ‌نمایی
          </span>
        </div>

        {images.length > 1 && (
          <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto">
            {images.map((img, i) => (
              <button
                key={img + i}
                type="button"
                onClick={() => setIdx(i)}
                className={`grid h-[58px] w-[58px] shrink-0 place-items-center overflow-hidden rounded-xl border bg-surface2 p-1 transition sm:h-16 sm:w-16 ${
                  i === idx ? "border-strong ring-2 ring-strong/15" : "border-line hover:border-brand/50"
                }`}
                aria-label={`تصویر ${i + 1}`}
              >
                <Image src={img} alt="" width={80} height={80} className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        )}
      </div>

      {zoom && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setZoom(false)}
        >
          <div className="relative max-h-full w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoom(false)}
              aria-label="بستن"
              className="absolute -top-3 end-0 z-10 grid h-9 w-9 place-items-center rounded-full bg-surface text-ink shadow-lg"
            >
              <Icon name="close" size={18} />
            </button>
            <Image
              src={images[idx]}
              alt={product.name}
              width={1200}
              height={1200}
              className="max-h-[85vh] w-full rounded-3xl bg-surface object-contain p-4"
            />
            {images.length > 1 && (
              <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between px-2">
                <button type="button" onClick={() => move(-1)} aria-label="قبلی" className="grid h-10 w-10 place-items-center rounded-full bg-surface/80 text-ink">
                  <Icon name="chevronRight" size={18} />
                </button>
                <button type="button" onClick={() => move(1)} aria-label="بعدی" className="grid h-10 w-10 place-items-center rounded-full bg-surface/80 text-ink">
                  <Icon name="chevronLeft" size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
