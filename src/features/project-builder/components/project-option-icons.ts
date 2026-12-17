import {
  Globe, Package, BriefcaseBusiness, Target, UserPlus, FlaskConical,
  ShoppingBag, CreditCard, FileText, Users, Database, Settings,
  Workflow, Plug, MessagesSquare, ChartNoAxesCombined, RefreshCw,
  Ellipsis, ShoppingCart, Server, TrendingUp, LayoutTemplate,
  Palette, Image, Code, FileQuestion,
} from "lucide-react";

export const objectiveIcons = {
  "establish-presence": Globe,
  "present-product": Package,
  "present-service": BriefcaseBusiness,
  "generate-leads": Target,
  "drive-signups": UserPlus,
  "validate-idea": FlaskConical,
  "sell-products": ShoppingBag,
  "sell-services": CreditCard,
  "manage-content": FileText,
  "manage-customers": Users,
  "manage-data": Database,
  "improve-operations": Settings,
  "automate-workflows": Workflow,
  "connect-systems": Plug,
  "build-community": MessagesSquare,
  "measure-performance": ChartNoAxesCombined,
  "modernize-existing": RefreshCw,
  other: Ellipsis,
} as const;

export const capabilityGroupIcons = {
  commerce: ShoppingCart,
  operations: Settings,
  content: FileText,
  growth: TrendingUp,
  community: Users,
  integrations: Plug,
  infrastructure: Server,
} as const;

export const materialIcons = {
  "design-file": LayoutTemplate,
  "website-reference": Globe,
  "brand-assets": Palette,
  content: FileText,
  images: Image,
  "existing-codebase": Code,
  nothing: FileQuestion,
} as const;
