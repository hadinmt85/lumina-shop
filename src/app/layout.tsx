import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/providers/StoreProvider";
import { PetalBackground } from "@/components/layout/PetalBackground";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Toast } from "@/components/layout/Toast";

export const metadata: Metadata = {
  title: {
    default: "لومینا | فروشگاه اینترنتی لوازم آرایشی و بهداشتی",
    template: "%s | لومینا",
  },
  description:
    "خرید آنلاین لوازم آرایشی، مراقبت پوست، مو و بدن از برندهای اصل با ضمانت اصالت کالا و ارسال سریع — فروشگاه لومینا.",
  metadataBase: new URL("https://lumina-shop-phi.vercel.app"),
  keywords: ["لوازم آرایشی", "مراقبت پوست", "فروشگاه آنلاین", "لومینا", "cosmetics"],
  openGraph: {
    title: "لومینا | فروشگاه اینترنتی لوازم آرایشی و بهداشتی",
    description: "خرید آنلاین لوازم آرایشی، مراقبت پوست، مو و بدن از برندهای اصل با ضمانت اصالت کالا و ارسال سریع.",
    locale: "fa_IR",
    siteName: "لومینا",
    type: "website",
    url: "/",
    images: [
      {
        url: "/og/lumina-og.png",
        width: 1200,
        height: 630,
        alt: "لومینا | فروشگاه اینترنتی لوازم آرایشی و بهداشتی",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "لومینا | فروشگاه اینترنتی لوازم آرایشی و بهداشتی",
    description: "خرید آنلاین لوازم آرایشی، مراقبت پوست، مو و بدن از برندهای اصل با ضمانت اصالت کالا و ارسال سریع.",
    images: ["/og/lumina-og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d12" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('laroje.theme');var d=t?t==='dark':false;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <StoreProvider>
          <PetalBackground />
          <div className="relative z-10">
            <a
              href="#main-content"
              className="fixed start-3 top-3 z-[200] -translate-y-20 rounded-full bg-ink px-4 py-2 text-xs text-page transition focus:translate-y-0"
            >
              پرش به محتوای اصلی
            </a>
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
          </div>
          <CartDrawer />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
