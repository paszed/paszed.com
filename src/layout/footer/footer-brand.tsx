import { BrandWordmark } from "@/brand";
import type { FooterContent } from "@/content/footer/types";
import { localizePath, type Locale } from "@/i18n";
import { FooterPreferences } from "./footer-preferences";

interface FooterBrandProps {
  content: FooterContent;
  locale: Locale;
}

export function FooterBrand({ content, locale }: FooterBrandProps) {
  return (
    <div className="flex min-w-0 flex-col items-start lg:max-w-sm">
      <BrandWordmark
        href={localizePath("/", locale)}
        className="text-xl sm:text-2xl"
      />

      <p className="mt-5 text-xl font-black tracking-tight text-fg">
        {content.brand.description}
      </p>

      <FooterPreferences label={content.preferencesLabel} />
    </div>
  );
}
