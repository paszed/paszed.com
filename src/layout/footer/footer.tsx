import { getFooter } from "@/content/footer";
import type { Locale } from "@/i18n";
import { Container } from "@/ui";
import { FooterBrand } from "./footer-brand";
import { FooterNavigation } from "./footer-navigation";
import { FooterSocial } from "./footer-social";
import { FooterBottom } from "./footer-bottom";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const content = getFooter(locale);

  return (
    <footer className="border-t border-border bg-background text-fg">
      <Container>
        <div className="grid gap-12 py-12 lg:grid-cols-[minmax(250px,1fr)_minmax(0,2.5fr)] lg:gap-16 lg:py-14">
          <FooterBrand content={content} locale={locale} />

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:gap-x-12">
            <FooterNavigation content={content} locale={locale} />
            <FooterSocial content={content} />
          </div>
        </div>

        <FooterBottom content={content} />
      </Container>
    </footer>
  );
}
