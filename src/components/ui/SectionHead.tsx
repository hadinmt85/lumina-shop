import Link from "next/link";
import { Icon } from "@/components/ui/Icons";

export function SectionHead({
  title,
  subtitle,
  href,
  linkLabel = "مشاهده همه",
  icon = "sparkles",
  iconColor = "#ff7b8a",
}: {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  icon?: React.ComponentProps<typeof Icon>["name"];
  iconColor?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-2xl" style={{ background: `${iconColor}1a`, color: iconColor }}>
          <Icon name={icon} size={19} />
        </span>
        <div>
          <h2 className="text-[17px] font-bold leading-7 text-ink sm:text-xl">{title}</h2>
          {subtitle && <p className="mt-0.5 text-[11px] text-subtle sm:text-xs">{subtitle}</p>}
        </div>
      </div>
      {href && (
        <Link
          href={href}
          className="flex shrink-0 items-center gap-1 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-medium text-muted transition hover:border-brand hover:text-strong sm:text-xs"
        >
          {linkLabel}
          <Icon name="chevronLeft" size={13} />
        </Link>
      )}
    </div>
  );
}
