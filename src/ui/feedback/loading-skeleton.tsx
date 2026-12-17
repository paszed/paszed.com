import { cn } from "@/lib/utils";
type LoadingSkeletonProps = {
  className?: string;
};

export function LoadingSkeleton({ className = "" }: LoadingSkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("block animate-pulse rounded-sm bg-muted motion-reduce:animate-none", className)}
    />
  );
}
