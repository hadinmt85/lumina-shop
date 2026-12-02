import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";
import { Breadcrumb } from "@/components/home/HomeSections";

export const metadata: Metadata = { title: "ورود و ثبت‌نام" };

export default function LoginPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "ورود / ثبت‌نام" }]} />
      <LoginForm />
    </div>
  );
}
