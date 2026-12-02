import type { Metadata } from "next";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = { title: "قوانین و مقررات" };

const sections = [
  {
    title: "۱. پذیرش قوانین",
    text: "با ثبت سفارش در فروشگاه اینترنتی لومینا، شما تأیید می‌کنید که این قوانین و مقررات را مطالعه کرده و می‌پذیرید. لومینا حق به‌روزرسانی این قوانین را در هر زمان محفوظ می‌دارد.",
  },
  {
    title: "۲. ثبت سفارش و قیمت‌ها",
    text: "قیمت‌های درج‌شده در سایت به تومان و شامل مالیات بر ارزش افزوده است. در صورت بروز خطای فنی در قیمت یا موجودی، لومینا حق لغو سفارش و بازگشت کامل وجه را دارد. تأیید نهایی سفارش پس از پرداخت انجام می‌شود.",
  },
  {
    title: "۳. اصالت کالا",
    text: "تمام محصولات لومینا اورجینال و دارای ضمانت اصالت هستند. در صورت اثبات مغایرت، کالا با هزینه لومینا بازگردانده و وجه شما به‌صورت کامل مسترد می‌شود.",
  },
  {
    title: "۴. ارسال و تحویل",
    text: "سفارش‌ها ظرف ۱ تا ۳ روز کاری آماده و تحویل پست می‌شوند. زمان تحویل بسته به مقصد متغیر است. مسئولیت صحت نشانی و شماره تماس با خریدار است.",
  },
  {
    title: "۵. بازگشت کالا",
    text: "کالاهای بازگشتی باید در بسته‌بندی اصلی، بازنشده و بدون آسیب باشند. مهلت بازگشت ۷ روز پس از تحویل است. محصولات بهداشتی بازشده به دلیل مسائل بهداشتی قابل بازگشت نیستند.",
  },
  {
    title: "۶. حریم خصوصی",
    text: "اطلاعات شما فقط برای پردازش سفارش و بهبود تجربه خرید استفاده می‌شود و در اختیار اشخاص ثالث قرار نمی‌گیرد. برای جزئیات بیشتر صفحه حریم خصوصی را مطالعه کنید.",
  },
  {
    title: "۷. مسئولیت‌ها",
    text: "استفاده از محصولات باید مطابق دستور سازنده باشد. لومینا مسئولیت واکنش‌های حساسیتی ناشی از عدم تست حساسیت یا استفاده نادرست را نمی‌پذیرد.",
  },
];

export default function TermsPage() {
  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "قوانین و مقررات" }]} />
      <div className="mx-auto max-w-3xl">
        <div className="rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:p-6">
          <h1 className="flex items-center gap-2 text-lg font-bold text-ink sm:text-2xl">
            <Icon name="shield" size={22} className="text-strong" />
            قوانین و مقررات
          </h1>
          <p className="mt-1 text-[11px] text-subtle">آخرین به‌روزرسانی: آذر ۱۴۰۵</p>
          <div className="prose-fa mt-4 text-[13px]">
            {sections.map((s) => (
              <div key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
