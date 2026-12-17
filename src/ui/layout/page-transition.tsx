import type { ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
  return <div className="motion-page flex min-w-0 flex-1 flex-col">{children}</div>;
}
