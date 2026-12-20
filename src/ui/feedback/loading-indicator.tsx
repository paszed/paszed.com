import { BrandSymbol } from "@/brand/brand-symbol";
import { cn } from "@/lib/utils";

type LoadingIndicatorProps = {
  className?: string;
};

export function LoadingIndicator({
  className = "",
}: LoadingIndicatorProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-flex size-10 shrink-0 items-center justify-center", className)}
    >
      <BrandSymbol className="paszed-loading-mark block size-full" />
    </span>
  );
}
