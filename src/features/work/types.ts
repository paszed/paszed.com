import type { WorkOfferingId } from "@/config/work";

interface WorkOfferingContent {
  title: string;
  description: string;
  capabilities: readonly string[];
}

export interface WorkContent {
  eyebrow: string;
  title: string;
  description: string;
  offerings: Record<WorkOfferingId, WorkOfferingContent>;
  process: {
    title: string;
    steps: readonly {
      id: "define" | "scope" | "build" | "deliver";
      title: string;
      description: string;
    }[];
  };
  inquire: string;
  builder: {
    title: string;
    description: string;
    action: string;
  };
  correspondence: {
    title: string;
    description: string;
    action: string;
  };
}
