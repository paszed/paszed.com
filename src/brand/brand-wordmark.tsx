import { brand } from "./brand";

export interface BrandWordmarkProps {
  href?: string;
  size?: "default" | "large";
  className?: string;
}

export function BrandWordmark({
  href = "/",
  size = "default",
  className,
}: BrandWordmarkProps) {
  const large = size === "large";

  return (
    <a
      href={href}
      aria-label="Paszed home"
      className={`motion-brand inline-flex min-h-11 shrink-0 items-center gap-2 font-sans font-bold leading-none tracking-[0.12em] ${large ? "text-2xl" : "text-lg sm:text-xl"} ${className ?? ""}`}
    >
      <span
        aria-hidden="true"
        className={`${large ? "size-14" : "size-10 sm:size-12"} motion-brand-mark shrink-0 bg-accent`}
        style={{
          mask: "url(/brand/mark.svg) center / contain no-repeat",
          WebkitMask: "url(/brand/mark.svg) center / contain no-repeat",
        }}
      />
      <span className="text-fg">{brand.wordmark}</span>
    </a>
  );
}
