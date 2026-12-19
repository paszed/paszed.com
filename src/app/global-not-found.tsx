import type { Metadata } from "next";
import { RecoveryState } from "@/ui/feedback/recovery-state";

import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | Edvard Pasz",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className="dark">
      <body>
        <main>
          <RecoveryState reason="not_found" fullScreen />
        </main>
      </body>
    </html>
  );
}
