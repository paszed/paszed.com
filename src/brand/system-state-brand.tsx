import { BrandSymbol } from "./brand-symbol";
import { brand } from "./brand";

interface SystemStateBrandProps {
  animated?: boolean;
}

export function SystemStateBrand({
  animated = false,
}: SystemStateBrandProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative grid h-36 w-56 place-items-center sm:h-44 sm:w-72">
        <span
          aria-hidden="true"
          className="system-state-halo pointer-events-none absolute inset-0"
        />
        <BrandSymbol
          className={`system-state-mark relative size-28 sm:size-36 ${animated ? "system-state-animated" : ""}`}
        />
      </div>
      <span className="font-sans text-3xl font-bold leading-none tracking-[0.12em] text-fg sm:text-4xl">
        {brand.wordmark}
      </span>
    </div>
  );
}
