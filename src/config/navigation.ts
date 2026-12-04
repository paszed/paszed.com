import type { NavigationItem } from "@/types/navigation";

export const navigation = [
  {
    id: "projects",
    href: "/projects",
  },
  {
    id: "about",
    href: "/about",
  },
] as const satisfies readonly NavigationItem[];
