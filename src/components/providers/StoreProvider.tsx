"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getProduct, products } from "@/data/site";

export type CartItem = { slug: string; qty: number; shade?: string };

type Toast = { id: number; message: string; kind: "success" | "info" | "error" };

type StoreValue = {
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  toast: Toast | null;
  coupon: string | null;
  count: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  addToCart: (slug: string, qty?: number, shade?: string) => void;
  updateQty: (slug: string, qty: number, shade?: string) => void;
  removeItem: (slug: string, shade?: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleWishlist: (slug: string) => void;
  isWished: (slug: string) => boolean;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  showToast: (message: string, kind?: Toast["kind"]) => void;
};

const StoreContext = createContext<StoreValue | null>(null);

function sameLine(a: CartItem, slug: string, shade?: string) {
  return a.slug === slug && (a.shade ?? "") === (shade ?? "");
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const c = localStorage.getItem("laroje.cart");
      const w = localStorage.getItem("laroje.wishlist");
      const cp = localStorage.getItem("laroje.coupon");
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
      if (cp) setCoupon(cp);
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("laroje.cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("laroje.wishlist", JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (coupon) localStorage.setItem("laroje.coupon", coupon);
    else localStorage.removeItem("laroje.coupon");
  }, [coupon, hydrated]);

  useEffect(() => {
    if (cartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const showToast = useCallback((message: string, kind: Toast["kind"] = "success") => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ id: Date.now(), message, kind });
    timer.current = setTimeout(() => setToast(null), 2800);
  }, []);

  const addToCart = useCallback(
    (slug: string, qty = 1, shade?: string) => {
      setCart((prev) => {
        const idx = prev.findIndex((i) => sameLine(i, slug, shade));
        if (idx > -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [...prev, { slug, qty, shade }];
      });
      const p = getProduct(slug);
      showToast(`${p?.name ?? "محصول"} به سبد خرید اضافه شد`);
      setCartOpen(true);
    },
    [showToast],
  );

  const updateQty = useCallback((slug: string, qty: number, shade?: string) => {
    setCart((prev) =>
      prev
        .map((i) => (sameLine(i, slug, shade) ? { ...i, qty: Math.max(0, qty) } : i))
        .filter((i) => i.qty > 0),
    );
  }, []);

  const removeItem = useCallback(
    (slug: string, shade?: string) => {
      setCart((prev) => prev.filter((i) => !sameLine(i, slug, shade)));
    },
    [],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (slug: string) => {
      setWishlist((prev) => {
        const has = prev.includes(slug);
        showToast(has ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد", has ? "info" : "success");
        return has ? prev.filter((s) => s !== slug) : [...prev, slug];
      });
    },
    [showToast],
  );

  const isWished = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const applyCoupon = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      const valid = ["FIRST", "LUMINA10", "LAROJE10"];
      if (valid.includes(normalized)) {
        setCoupon(normalized);
        showToast("کد تخفیف با موفقیت اعمال شد");
        return true;
      }
      showToast("کد تخفیف معتبر نیست", "error");
      return false;
    },
    [showToast],
  );

  const removeCoupon = useCallback(() => setCoupon(null), []);

  const { count, subtotal, discount, shipping, total } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    for (const item of cart) {
      const p = getProduct(item.slug) ?? products.find((x) => x.slug === item.slug);
      if (!p) continue;
      count += item.qty;
      subtotal += p.price * item.qty;
    }
    const discount = coupon ? Math.round(subtotal * 0.1) : 0;
    const after = subtotal - discount;
    const shipping = after === 0 ? 0 : after >= 2000000 ? 0 : 45000;
    return { count, subtotal, discount, shipping, total: after + shipping };
  }, [cart, coupon]);

  const value: StoreValue = {
    cart,
    wishlist,
    cartOpen,
    toast,
    coupon,
    count,
    subtotal,
    discount,
    shipping,
    total,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    toggleWishlist,
    isWished,
    applyCoupon,
    removeCoupon,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
