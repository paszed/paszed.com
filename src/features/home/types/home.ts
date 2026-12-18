export interface HomeHero {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  role: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

export interface HomeIntroduction {
  eyebrow: string;
  statement: string;
  statementEmphasis: string;
  description: string;
  builderTitle: string;
  builderDescription: string;
  builderSteps: readonly [string, string, string];
  builderCta: {
    label: string;
    href: string;
  };
}

export interface HomeContact {
  eyebrow: string;
  title: string;
  titleEmphasis: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
}

export interface HomeContent {
  hero: HomeHero;
  introduction: HomeIntroduction;
  contact: HomeContact;
}
