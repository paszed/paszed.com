import { site } from "@/config/site";
import type { FooterContent } from "@/content/footer/types";

export function FooterBottom({ content }: { content: FooterContent }) {
  const copyright = content.bottom.copyright
    .replace("{year}", String(new Date().getFullYear()))
    .replace("{owner}", site.owner);

  return (
    <div className="grid gap-5 border-t border-border py-7 text-xs text-fg-muted sm:grid-cols-2 sm:items-center">
      <span>{copyright}</span>
      <span className="sm:text-right">{content.bottom.tagline}</span>
    </div>
  );
}
