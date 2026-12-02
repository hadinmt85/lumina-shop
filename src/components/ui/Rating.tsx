import { Icon } from "@/components/ui/Icons";

export function Rating({
  value,
  count,
  size = 13,
  showValue = true,
}: {
  value?: number;
  count?: number;
  size?: number;
  showValue?: boolean;
}) {
  if (!value) return null;
  const full = Math.round(value);
  return (
    <div className="flex items-center gap-1" aria-label={`امتیاز ${value} از ۵`}>
      <div className="flex items-center gap-[1px] text-[#f5a623]">
        {[1, 2, 3, 4, 5].map((i) => (
          <Icon key={i} name="star" size={size} className={i <= full ? "opacity-100" : "opacity-25"} />
        ))}
      </div>
      {showValue && (
        <span className="text-[11px] text-subtle">
          {value.toLocaleString("fa-IR")}
          {typeof count === "number" && count > 0 ? ` (${count.toLocaleString("fa-IR")} نظر)` : ""}
        </span>
      )}
    </div>
  );
}
