export const footerNavigation = [
  {
    id: "about",
    href: "/about",
  },
  {
    id: "projects",
    href: "/projects",
  },
  {
    id: "specs",
    href: "/specs",
  },
  {
    id: "work",
    href: "/work",
  },
  {
    id: "contact",
    href: "/contact",
  },
] as const;

export const footerSocials = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/paszed",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/paszed",
  },
  {
    id: "reddit",
    label: "Reddit",
    href: "https://reddit.com/u/paszed",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/paszed_",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/edvard.pasz/",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@edvard.pasz",
  },
] as const satisfies readonly {
  id: string;
  label: string;
  href: `https://${string}`;
}[];
