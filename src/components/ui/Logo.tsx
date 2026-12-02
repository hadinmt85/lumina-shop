import type { SVGProps } from "react";

export function LuminaMark({
  className = "",
  strokeWidth = 2.6,
  ...rest
}: { strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      <path d="M32 4 38 26 60 32 38 38 32 60 26 38 4 32 26 26Z" />
      <path
        d="M32 19 35.5 28.5 45 32 35.5 35.5 32 45 28.5 35.5 19 32 28.5 28.5Z"
        fill="currentColor"
        fillOpacity="0.1"
        strokeWidth={strokeWidth * 0.55}
      />
      <circle cx="32" cy="32" r="2.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex select-none items-center gap-[0.42em] ${className}`} aria-label="لومینا">
      <LuminaMark className="h-[1.42em] w-[1.42em] shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-[1em] font-bold tracking-[-0.02em]">لومینا</span>
        <span
          dir="ltr"
          aria-hidden="true"
          className="mt-[0.24em] text-[0.29em] font-medium tracking-[0.42em] text-muted"
        >
          LUMINA
        </span>
      </span>
    </span>
  );
}
