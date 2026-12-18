import { MotionMain } from "@/ui/layout/motion-main";
import { CookieConsentBanner } from "@/features/privacy/components/cookie-consent-banner";
import { LocaleProvider } from "@/i18n/locale-provider";
import type { ReactNode } from "react";
import type { Viewport } from "next";
import { notFound } from "next/navigation";
import {
  Bodoni_Moda,
  Inter,
  JetBrains_Mono,
} from "next/font/google";

import { AnalyticsProvider } from "@/analytics/components/analytics-provider";
import { metadata } from "@/config/metadata";
import { isLocale, locales } from "@/i18n";
import { Footer } from "@/layout/footer/footer";
import { MobileNavigationProvider } from "@/providers/mobile-navigation-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { OptionalFeatureBoundary } from "@/ui/feedback/optional-feature-boundary";
import { ConnectivityNotice } from "@/ui/feedback/connectivity-notice";
import { RecoveryWorkerRegistration } from "@/ui/feedback/recovery-worker-registration";
import { Navbar } from "@/ui/navigation/navbar/navbar";

import "../globals.css";

export { metadata };

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f0e8" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
};

const skipNavigation = {
  en: "Skip to content",
  de: "Zum Inhalt springen",
  hu: "Ugrás a tartalomra",
} as const;

const sans = Inter({
  subsets: ["latin"],
  variable: "--site-font-sans",
  display: "swap",
});

const editorial = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--site-font-editorial",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--site-font-mono",
  display: "swap",
});

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html data-scroll-behavior="smooth"
      lang={locale}
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} ${editorial.variable}`}
    >
      <body>
        <LocaleProvider locale={locale}>
          <ThemeProvider>
            <MobileNavigationProvider>
              <div className="site-shell">
                <OptionalFeatureBoundary>
                  <AnalyticsProvider />
                </OptionalFeatureBoundary>
                <OptionalFeatureBoundary>
                  <RecoveryWorkerRegistration />
                </OptionalFeatureBoundary>
                <OptionalFeatureBoundary>
                  <ConnectivityNotice />
                </OptionalFeatureBoundary>
                <a href="#main-content" className="site-skip-link">
                  {skipNavigation[locale]}
                </a>
                <Navbar />

                <MotionMain>{children}</MotionMain>

                <Footer locale={locale} />
                <OptionalFeatureBoundary>
                  <CookieConsentBanner />
                </OptionalFeatureBoundary>
              </div>
            </MobileNavigationProvider>
          </ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
