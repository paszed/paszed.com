import { CalendarCheck } from "lucide-react";
import type { TimelineId } from "../domain/types";
import { ProjectCircleIndicator } from "./project-circle-indicator";

const fractions = {
  flexible: 0,
  "within-month": 0.75,
  "one-to-three-months": 0.5,
  "three-months-plus": 0.25,
} as const;

export function ProjectTimelineIndicator({ id }: { id: TimelineId }) {
  if (id === "specific-deadline") {
    return <CalendarCheck aria-hidden="true" className="size-5" strokeWidth={1.5} />;
  }

  return <ProjectCircleIndicator fraction={fractions[id]} className="size-5" />;
}
