import { brand } from "./brand";

export interface BrandWordmarkProps {
  href?: string;
  size?: "default" | "large" | "compact";
  className?: string;
}

export function BrandWordmark({
  href = "/",
  size = "default",
  className,
}: BrandWordmarkProps) {
  const large = size === "large";
  const compact = size === "compact";

  return (
    <a
      href={href}
      aria-label="Paszed home"
      className={`motion-brand inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent font-sans font-bold leading-none tracking-[0.12em] ${large ? "text-2xl" : compact ? "text-lg" : "text-lg sm:text-xl"} ${className ?? ""}`}
    >
      <span
        aria-hidden="true"
        className={`${large ? "size-14" : compact ? "size-10 sm:size-11" : "size-10 sm:size-12"} motion-brand-mark shrink-0 bg-accent`}
        style={{
          mask: "url(/brand/mark.svg) center / contain no-repeat",
          WebkitMask: "url(/brand/mark.svg) center / contain no-repeat",
        }}
      />
      <span className="text-fg">{brand.wordmark}</span>
    </a>
  );
}
