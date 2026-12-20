import type { Metadata } from "next";
import { GlobalRecovery } from "@/ui/feedback/global-recovery";

import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | Edvard Pasz",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body>
        <main>
          <GlobalRecovery reason="not_found" fullScreen />
        </main>
      </body>
    </html>
  );
}
