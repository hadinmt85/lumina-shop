export function faNum(n: number | string) {
  return String(n).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

const nf = new Intl.NumberFormat("fa-IR");

export function toman(n: number) {
  return nf.format(Math.round(n));
}

export function priceParts(n: number) {
  return { amount: nf.format(Math.round(n)), unit: "تومان" };
}

export function discountPercent(price: number, oldPrice?: number) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function faDigitsToEn(s: string) {
  return s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));
}

export function formatDateFa(d: Date) {
  return new Intl.DateTimeFormat("fa-IR", { dateStyle: "long" }).format(d);
}
