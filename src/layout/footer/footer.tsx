import { getFooter } from "@/content/footer";
import type { Locale } from "@/i18n";
import { Container } from "@/ui";
import { FooterBrand } from "./footer-brand";
import { FooterNavigation } from "./footer-navigation";
import { FooterSocial } from "./footer-social";
import { FooterContact } from "./footer-contact";
import { FooterLegal } from "./footer-legal";
import { FooterBottom } from "./footer-bottom";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const content = getFooter(locale);

  return (
    <footer className="border-t border-border bg-background text-fg">
      <Container>
        <div className="grid gap-10 py-10 xl:grid-cols-[1fr_4fr] lg:gap-12 lg:py-12">
          <FooterBrand content={content} locale={locale} />

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 lg:gap-x-10">
            <FooterNavigation content={content} locale={locale} />
            <FooterSocial content={content} />
            <FooterContact locale={locale} />
            <FooterLegal locale={locale} />
          </div>
        </div>

        <FooterBottom locale={locale} />
      </Container>
    </footer>
  );
}
