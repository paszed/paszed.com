export interface FooterContent {
  navigation: {
    title: string;
    labels: {
      projects: string;
      about: string;
      specs: string;
      work: string;
      contact: string;
    };
  };

  preferencesLabel: string;

  social: {
    title: string;
    ariaLabel: string;
  };

}
