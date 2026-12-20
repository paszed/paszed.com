import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function BrandSymbol({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0 text-accent", className)}
      {...props}
    >
      <g stroke="currentColor" strokeWidth="3.2">
        <circle cx="20.5" cy="26" r="11.5" />
        <path d="M9 26H32" />
        <circle cx="43.5" cy="26" r="11.5" />
        <path d="M32 26V48" />
      </g>
    </svg>
  );
}
