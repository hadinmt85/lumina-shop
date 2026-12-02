import type { Metadata } from "next";
import { AccountView } from "@/components/account/AccountView";
import { Breadcrumb } from "@/components/home/HomeSections";

export const metadata: Metadata = { title: "حساب کاربری" };

export default function AccountPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "حساب کاربری" }]} />
      <h1 className="mb-4 text-lg font-bold text-ink sm:text-2xl">حساب کاربری</h1>
      <AccountView />
    </div>
  );
}
