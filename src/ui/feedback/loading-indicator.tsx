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
      style={{ perspective: "400px" }}
    >
      <span
        className="paszed-loading-mark block size-full bg-accent"
        style={{
          maskImage: "url(/brand/mark.svg)",
          maskSize: "contain",
          maskPosition: "center",
          maskRepeat: "no-repeat",
        }}
      />
    </span>
  );
}
