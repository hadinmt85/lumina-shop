import { notFound } from "next/navigation";
import Link from "next/link";
import { ShopView } from "@/components/catalog/ShopView";
import { Breadcrumb } from "@/components/home/HomeSections";
import { Icon } from "@/components/ui/Icons";
import { categories, products, type CategoryNode } from "@/data/site";

const meta: Record<string, { icon: "flower" | "leaf" | "sun" | "wand"; color: string; desc: string }> = {
  cosmetic: { icon: "wand", color: "#e11d48", desc: "رژ لب، ریمل، کرم پودر، سایه و هر آنچه برای آرایش صورت و چشم لازم دارید." },
  body: { icon: "leaf", color: "#2563eb", desc: "لایه‌بردار، دئودورانت، شامپو بدن و مراقبت‌های روزانه پوست بدن." },
  skin: { icon: "sun", color: "#0d9488", desc: "سرم، مرطوب‌کننده، ضد آفتاب و ضد جوش از برندهای تخصصی پوست." },
  hair: { icon: "wand", color: "#d97706", desc: "شامپو، ماسک مو، ابزار حالت‌دهی و تقویت‌کننده مژه و ابرو." },
};

function findNode(root: CategoryNode, slugs: string[]): CategoryNode | null {
  let node: CategoryNode = root;
  for (const s of slugs) {
    const next = node.children?.find((c) => c.slug === s);
    if (!next) return null;
    node = next;
  }
  return node;
}

function chain(root: CategoryNode, slugs: string[]): CategoryNode[] {
  const out = [root];
  let node = root;
  for (const s of slugs) {
    const next = node.children?.find((c) => c.slug === s);
    if (!next) break;
    out.push(next);
    node = next;
  }
  return out;
}

export function CategoryView({ rootSlug, slugs = [] }: { rootSlug: string; slugs?: string[] }) {
  const root = categories.find((c) => c.slug === rootSlug);
  if (!root) notFound();
  const current = findNode(root, slugs);
  if (!current) notFound();
  const trail = chain(root, slugs);
  const info = meta[root.slug] ?? meta.cosmetic;
  const children = current.children ?? root.children ?? [];
  const count = products.filter((p) => p.categoryHref === current.href || p.categoryHref.startsWith(current.href + "/")).length;

  return (
    <div className="container-x py-4 sm:py-6">
      <Breadcrumb
        items={[{ label: "خانه", href: "/" }, { label: root.title, href: root.href }, ...trail.slice(1).map((t) => ({ label: t.title, href: t.href }))]}
      />

      <div className="relative mb-4 overflow-hidden rounded-[1.5rem] border border-line bg-surface p-4 shadow-card sm:p-5">
        <div
          className="pointer-events-none absolute -end-10 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl"
          style={{ background: info.color }}
        />
        <div className="relative flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
              style={{ background: `${info.color}14`, color: info.color }}
            >
              <Icon name={info.icon} size={24} />
            </span>
            <div>
              <h1 className="text-lg font-bold text-ink sm:text-2xl">{current.title}</h1>
              <p className="mt-1 max-w-xl text-[11px] leading-5 text-muted sm:text-xs">{info.desc}</p>
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-1 self-start rounded-full bg-surface2 px-3 py-1.5 text-[11px] text-muted sm:self-auto">
            <Icon name="package" size={14} />
            {count.toLocaleString("fa-IR")} کالا
          </span>
        </div>

        {children.length > 0 && (
          <div className="relative mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3">
            {current.href !== root.href && (
              <Link href={root.href} className="rounded-full border border-line bg-surface2 px-3 py-1.5 text-[11px] text-muted transition hover:border-brand hover:text-strong">
                همه {root.title}
              </Link>
            )}
            {children.map((c) => (
              <Link
                key={c.slug}
                href={c.href}
                className={`rounded-full border px-3 py-1.5 text-[11px] transition ${
                  c.href === current.href
                    ? "border-brand bg-brandsoft text-strong"
                    : "border-line bg-surface2 text-muted hover:border-brand hover:text-strong"
                }`}
              >
                {c.title}
              </Link>
            ))}
          </div>
        )}
      </div>

      <ShopView key={current.href} lockedCategory={current.href} compactFilters />
    </div>
  );
}
