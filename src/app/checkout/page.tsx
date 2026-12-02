import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { Breadcrumb } from "@/components/home/HomeSections";

export const metadata: Metadata = { title: "تکمیل خرید" };

export default function CheckoutPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "سبد خرید", href: "/cart" }, { label: "تکمیل خرید" }]} />
      <h1 className="mb-4 text-lg font-bold text-ink sm:text-2xl">تکمیل خرید</h1>
      <CheckoutView />
    </div>
  );
}
