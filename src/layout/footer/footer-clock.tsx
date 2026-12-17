"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n";

const cityNames: Record<Locale, string> = {
  en: "Vienna",
  de: "Wien",
  hu: "Bécs",
};

const clockLabels: Record<Locale, string> = {
  en: "Local time in Vienna",
  de: "Ortszeit in Wien",
  hu: "Helyi idő Bécsben",
};

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Vienna",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function FooterClock({ locale }: { locale: Locale }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      role="timer"
      aria-label={clockLabels[locale]}
      aria-live="off"
      className="flex items-center justify-center gap-2.5 font-mono text-xs sm:justify-end"
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
      <span className="uppercase tracking-wider">{cityNames[locale]}</span>
      <span className="tabular-nums text-fg-secondary">{time ?? "--:--:--"}</span>
    </div>
  );
}
