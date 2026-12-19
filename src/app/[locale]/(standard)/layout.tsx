import type { ReactNode } from "react";
import { notFound } from "next/navigation";

import { isLocale } from "@/i18n";
import { Footer } from "@/layout/footer/footer";
import { Navbar } from "@/ui/navigation/navbar/navbar";
import { MotionMain } from "@/ui/layout/motion-main";

export default async function StandardLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return (
    <>
      <Navbar />
      <MotionMain>{children}</MotionMain>
      <Footer locale={locale} />
    </>
  );
}
