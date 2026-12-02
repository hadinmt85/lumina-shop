"use client";

import { Icon } from "@/components/ui/Icons";
import { useStore } from "@/components/providers/StoreProvider";

export function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  const color =
    toast.kind === "error" ? "text-rose-300" : toast.kind === "info" ? "text-sky-300" : "text-emerald-300";
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[100] -translate-x-1/2">
      <div className="animate-pop flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[12px] font-medium text-page shadow-float">
        <Icon name={toast.kind === "error" ? "close" : "check"} size={15} className={color} />
        {toast.message}
      </div>
    </div>
  );
}
