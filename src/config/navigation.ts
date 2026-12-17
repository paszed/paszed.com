import type { NavigationItem } from "@/types/navigation";

export const navigation = [
  { id: "about", href: "/about" },
  { id: "projects", href: "/projects" },
  { id: "specs", href: "/specs" },
  { id: "work", href: "/work" },
] as const satisfies readonly NavigationItem[];
