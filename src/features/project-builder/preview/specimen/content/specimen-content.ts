export const SPECIMEN_CONTENT = {
  brand: "Northstar",
  navigation: ["Product", "Pricing", "Contact"],
  eyebrow: "Digital products",
  headline: "Build better customer experiences.",
  description:
    "Focused digital experiences for teams that care about speed, clarity, and execution.",
  primaryAction: "Start building",
  secondaryAction: "Learn more",
  product: {
    name: "Northstar One",
    description: "Everything your team needs to move from idea to launch.",
    price: "€49",
  },
  pricing: [
    { name: "Start", price: "€29", detail: "For small projects" },
    { name: "Build", price: "€79", detail: "For growing teams" },
    { name: "Scale", price: "€149", detail: "For larger systems" },
  ],
  metrics: [
    { value: "12k", label: "projects shipped" },
    { value: "99.9%", label: "uptime" },
    { value: "24h", label: "response time" },
  ],
} as const;
