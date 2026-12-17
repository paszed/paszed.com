import type { SVGProps } from "react";

interface ProjectCircleIndicatorProps extends SVGProps<SVGSVGElement> {
  fraction: number;
}

export function ProjectCircleIndicator({
  fraction, ...props
}: ProjectCircleIndicatorProps) {
  const value = Math.max(0, Math.min(1, fraction));

  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="8"
        pathLength="100"
        strokeDasharray={`${value * 100} 100`}
        transform="rotate(-90 12 12)"
      />
    </svg>
  );
}
