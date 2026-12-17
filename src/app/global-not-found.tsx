import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found | Edvard Pasz",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-dvh flex-col items-center justify-center bg-[#050505] px-6 text-center text-[#eeeae2]">
          <p className="font-mono text-xs tracking-[0.2em] text-[#b5a078]">404</p>
          <h1 className="mt-6 font-serif text-5xl font-normal tracking-tight sm:text-7xl">Page not found</h1>
          <p className="mt-6 text-sm leading-7 text-[#a6a097]">The requested page could not be found.</p>
          <Link href="/" className="mt-10 inline-flex min-h-12 items-center rounded-sm bg-[#eeeae2] px-8 text-sm font-medium text-[#050505] hover:bg-[#d8d3c8]">
            Return home
          </Link>
        </main>
      </body>
    </html>
  );
}
