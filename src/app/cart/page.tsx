import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = { title: "سبد خرید" };

export default function CartPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "سبد خرید" }]} />
      <div className="mb-4 flex items-center justify-between">
        <h1 className="flex items-center gap-2 text-lg font-bold text-ink sm:text-2xl">
          <Icon name="cart" size={22} className="text-strong" />
          سبد خرید
        </h1>
        <span className="hidden items-center gap-1 text-[11px] text-muted sm:flex">
          <Icon name="lock" size={13} /> پرداخت امن
        </span>
      </div>
      <CartView />
    </div>
  );
}
