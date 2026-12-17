import {
  PanelTop,
  Globe,
  ShoppingBag,
  LayoutDashboard,
  Smartphone,
  Users,
  ClipboardList,
  Calculator,
  Workflow,
  Plug,
  Server,
  Shapes,
  type LucideIcon,
} from "lucide-react";
import type { ProjectTypeId } from "../domain/types";

export const projectTypeIcons: Record<ProjectTypeId, LucideIcon> = {
  "landing-page": PanelTop,
  website: Globe,
  commerce: ShoppingBag,
  "web-app": LayoutDashboard,
  "mobile-app": Smartphone,
  community: Users,
  form: ClipboardList,
  calculator: Calculator,
  automation: Workflow,
  integration: Plug,
  infrastructure: Server,
  custom: Shapes,
};
