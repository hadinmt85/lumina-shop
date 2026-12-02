"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { homeBanners } from "@/data/site";

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % homeBanners.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const go = (dir: number) =>
    setIndex((i) => (i + dir + homeBanners.length) % homeBanners.length);

  return (
    <div
      className="group relative overflow-hidden rounded-[1.75rem] border border-line bg-surface2 shadow-card sm:rounded-[2rem]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[16/10] w-full sm:aspect-[2.05/1] lg:aspect-[2.45/1]">
        {homeBanners.map((b, i) => (
          <Link
            key={b.image}
            href={b.href}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            <Image
              src={b.image}
              alt={b.alt}
              fill
              priority={i === 0}
              sizes="(max-width: 1320px) 100vw, 1320px"
              className={`object-cover transition-transform duration-[4000ms] ${i === index ? "scale-105" : "scale-100"}`}
            />
          </Link>
        ))}

        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/5 to-transparent" />

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="اسلاید بعدی"
          className="absolute end-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-white/70 text-[#1b1b1b] shadow-sm backdrop-blur transition hover:bg-white sm:h-10 sm:w-10"
        >
          <Icon name="chevronLeft" size={18} />
        </button>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="اسلاید قبلی"
          className="absolute start-3 top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-white/70 text-[#1b1b1b] shadow-sm backdrop-blur transition hover:bg-white sm:h-10 sm:w-10"
        >
          <Icon name="chevronRight" size={18} />
        </button>

        <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-1.5 backdrop-blur">
          {homeBanners.map((b, i) => (
            <button
              key={b.image}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`اسلاید ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-5 bg-white" : "w-1.5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
