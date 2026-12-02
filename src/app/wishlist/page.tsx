import type { Metadata } from "next";
import { WishlistView } from "@/components/account/WishlistView";
import { Breadcrumb } from "@/components/home/HomeSections";

export const metadata: Metadata = { title: "علاقه‌مندی‌ها" };

export default function WishlistPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "علاقه‌مندی‌ها" }]} />
      <h1 className="mb-4 text-lg font-bold text-ink sm:text-2xl">علاقه‌مندی‌ها</h1>
      <WishlistView />
    </div>
  );
}
