export const buttonBase = "inline-flex min-h-12 items-center justify-center rounded-sm border px-8 text-base font-semibold motion-press motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40";

export const buttonVariants = {
  primary: "border-transparent bg-fg text-background hover:bg-fg-secondary",
  secondary: "border-border bg-transparent text-fg hover:border-fg-secondary",
  ghost: "border-transparent bg-transparent text-fg-secondary hover:text-fg",
} as const;
