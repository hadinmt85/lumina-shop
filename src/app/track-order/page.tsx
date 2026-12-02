import type { Metadata } from "next";
import { TrackOrder } from "@/components/orders/TrackOrder";
import { Breadcrumb } from "@/components/home/HomeSections";

export const metadata: Metadata = { title: "پیگیری سفارشات" };

export default async function TrackOrderPage({ searchParams }: { searchParams: Promise<{ code?: string }> }) {
  const { code = "" } = await searchParams;
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "پیگیری سفارشات" }]} />
      <h1 className="mb-4 text-lg font-bold text-ink sm:text-2xl">پیگیری سفارشات</h1>
      <TrackOrder initialCode={code} />
    </div>
  );
}
