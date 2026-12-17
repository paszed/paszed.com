import type { Locale } from "@/i18n/config";

export const projectDeliveryCopy = {
  en: {
    undecided: "Not decided yet",
    custom: "Custom amount",
    amount: "Approximate amount (USD)",
    explanation: "Indicative budget, not a quotation.",
    saved: "Previously saved budget",
    deadline: "Choose today or a later date.",
  },
  de: {
    undecided: "Noch nicht entschieden",
    custom: "Eigener Betrag",
    amount: "Ungefährer Betrag (USD)",
    explanation: "Unverbindliche Budgetangabe, kein Angebot.",
    saved: "Zuvor gespeichertes Budget",
    deadline: "Wähle heute oder ein späteres Datum.",
  },
  hu: {
    undecided: "Még nem döntöttem el",
    custom: "Egyéni összeg",
    amount: "Hozzávetőleges összeg (USD)",
    explanation: "Tájékoztató jellegű keretösszeg, nem árajánlat.",
    saved: "Korábban mentett költségkeret",
    deadline: "Válaszd a mai napot vagy egy későbbi dátumot.",
  },
} satisfies Record<Locale, Record<string, string>>;
