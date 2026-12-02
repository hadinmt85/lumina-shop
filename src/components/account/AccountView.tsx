"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icons";
import { useStore } from "@/components/providers/StoreProvider";
import { getProduct } from "@/data/site";
import { toman } from "@/lib/format";

type User = { name: string; phone: string };
type Order = { code: string; total: number; date: string; items: { slug: string; qty: number }[] };

export function AccountView() {
  const { wishlist } = useStore();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [order, setOrder] = useState<Order | null>(null);
  const [tab, setTab] = useState<"dashboard" | "orders" | "addresses" | "profile">("dashboard");

  useEffect(() => {
    try {
      const u = localStorage.getItem("laroje.user");
      setUser(u ? JSON.parse(u) : null);
      const o = localStorage.getItem("laroje.lastOrder");
      if (o) setOrder(JSON.parse(o));
    } catch {
      setUser(null);
    }
  }, []);

  function logout() {
    localStorage.removeItem("laroje.user");
    setUser(null);
  }

  if (user === undefined) {
    return <div className="h-64 animate-pulse rounded-[1.5rem] border border-line bg-surface" />;
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md rounded-[1.5rem] border border-line bg-surface p-8 text-center shadow-card">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brandsoft text-strong">
          <Icon name="user" size={30} />
        </span>
        <h2 className="mt-3 text-base font-bold text-ink">برای مشاهده حساب کاربری وارد شوید</h2>
        <p className="mt-1 text-xs leading-6 text-muted">با ورود به حساب، سفارش‌ها و اطلاعات خود را مدیریت کنید.</p>
        <Link href="/login" className="btn-primary mt-4 px-6 py-2.5 text-xs">
          ورود / ثبت‌نام
        </Link>
      </div>
    );
  }

  const menu = [
    { key: "dashboard" as const, label: "داشبورد", icon: "home" as const },
    { key: "orders" as const, label: "سفارش‌های من", icon: "package" as const },
    { key: "addresses" as const, label: "آدرس‌ها", icon: "mapPin" as const },
    { key: "profile" as const, label: "اطلاعات حساب", icon: "user" as const },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr] lg:items-start">
      <aside className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
        <div className="flex items-center gap-2.5 border-b border-line pb-4">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-brandsoft text-base font-bold text-strong">
            {user.name.slice(0, 1)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink">{user.name}</p>
            <p className="text-[11px] text-subtle" dir="ltr">
              {user.phone}
            </p>
          </div>
        </div>
        <nav className="mt-3 space-y-1">
          {menu.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => setTab(m.key)}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-[12px] transition ${
                tab === m.key ? "bg-brandsoft text-strong" : "text-muted hover:bg-surface2 hover:text-ink"
              }`}
            >
              <Icon name={m.icon} size={16} />
              {m.label}
            </button>
          ))}
          <Link href="/wishlist" className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-[12px] text-muted hover:bg-surface2 hover:text-ink">
            <Icon name="heart" size={16} />
            علاقه‌مندی‌ها
            <span className="ms-auto rounded-full bg-surface2 px-1.5 text-[9px]">{wishlist.length.toLocaleString("fa-IR")}</span>
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-[12px] text-rose-500 hover:bg-rose-50"
          >
            <Icon name="close" size={16} />
            خروج از حساب
          </button>
        </nav>
      </aside>

      <div className="space-y-3">
        {tab === "dashboard" && (
          <>
            <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
              <h1 className="text-base font-bold text-ink">{user.name} عزیز، خوش آمدید 👋</h1>
              <p className="mt-1 text-[11.5px] text-muted">از این‌جا می‌توانید سفارش‌ها، آدرس‌ها و اطلاعات حساب خود را مدیریت کنید.</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: "سفارش‌ها", value: order ? 1 : 0, icon: "package" as const, color: "#3b82f6" },
                { label: "علاقه‌مندی‌ها", value: wishlist.length, icon: "heart" as const, color: "#e11d48" },
                { label: "آدرس‌ها", value: 1, icon: "mapPin" as const, color: "#10b981" },
                { label: "کیف پول", value: 0, icon: "card" as const, color: "#8b5cf6" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-line bg-surface p-3 shadow-card">
                  <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${s.color}14`, color: s.color }}>
                    <Icon name={s.icon} size={18} />
                  </span>
                  <p className="mt-2 text-lg font-bold text-ink">{s.value.toLocaleString("fa-IR")}</p>
                  <p className="text-[10.5px] text-muted">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-bold text-ink">آخرین سفارش</h2>
                <button type="button" onClick={() => setTab("orders")} className="text-[11px] text-strong hover:underline">
                  همه سفارش‌ها
                </button>
              </div>
              {order ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface2 p-3">
                  <div>
                    <p className="text-[12px] font-bold text-ink" dir="ltr">
                      {order.code}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-muted">
                      {new Date(order.date).toLocaleDateString("fa-IR")} — {toman(order.total)} تومان
                    </p>
                  </div>
                  <Link href={`/track-order?code=${order.code}`} className="btn-ghost px-3 py-2 text-[11px]">
                    پیگیری سفارش
                  </Link>
                </div>
              ) : (
                <p className="rounded-2xl bg-surface2 py-8 text-center text-[11.5px] text-muted">هنوز سفارشی ثبت نکرده‌اید.</p>
              )}
            </div>
          </>
        )}

        {tab === "orders" && (
          <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
            <h2 className="mb-3 text-sm font-bold text-ink">سفارش‌های من</h2>
            {order ? (
              <div className="overflow-hidden rounded-2xl border border-line">
                <div className="flex items-center justify-between bg-surface2 px-3 py-2 text-[10.5px] text-subtle">
                  <span>کد سفارش</span>
                  <span>تاریخ</span>
                  <span>مبلغ</span>
                  <span>وضعیت</span>
                </div>
                <div className="flex items-center justify-between px-3 py-3 text-[11px]">
                  <span className="font-bold text-ink" dir="ltr">
                    {order.code}
                  </span>
                  <span className="text-muted">{new Date(order.date).toLocaleDateString("fa-IR")}</span>
                  <span className="text-ink">{toman(order.total)}</span>
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[9.5px] text-amber-700">در حال پردازش</span>
                </div>
              </div>
            ) : (
              <p className="rounded-2xl bg-surface2 py-10 text-center text-[11.5px] text-muted">سفارشی برای نمایش وجود ندارد.</p>
            )}
          </div>
        )}

        {tab === "addresses" && (
          <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
            <h2 className="mb-3 text-sm font-bold text-ink">آدرس‌های من</h2>
            <div className="rounded-2xl border border-line bg-surface2 p-3">
              <p className="text-[12px] font-bold text-ink">{user.name}</p>
              <p className="mt-1 text-[11px] leading-6 text-muted">تهران، تهران، خیابان ولیعصر، پلاک ۱، واحد ۲</p>
              <p className="text-[11px] text-muted" dir="ltr">
                {user.phone}
              </p>
              <span className="mt-2 inline-block rounded-full bg-brandsoft px-2 py-0.5 text-[9.5px] text-strong">آدرس پیش‌فرض</span>
            </div>
            <button type="button" className="btn-ghost mt-3 px-4 py-2 text-[11px]">
              <Icon name="plus" size={13} />
              افزودن آدرس جدید
            </button>
          </div>
        )}

        {tab === "profile" && (
          <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card">
            <h2 className="mb-3 text-sm font-bold text-ink">اطلاعات حساب</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-[11px] text-muted">نام و نام خانوادگی</span>
                <input defaultValue={user.name} className="field h-10" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] text-muted">شماره موبایل</span>
                <input defaultValue={user.phone} className="field h-10" dir="ltr" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] text-muted">ایمیل</span>
                <input placeholder="example@mail.com" className="field h-10" dir="ltr" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[11px] text-muted">تاریخ تولد</span>
                <input placeholder="۱۳۷۰/۰۱/۰۱" className="field h-10" />
              </label>
            </div>
            <button type="button" className="btn-primary mt-3 px-5 py-2 text-[11px]">
              ذخیره تغییرات
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
