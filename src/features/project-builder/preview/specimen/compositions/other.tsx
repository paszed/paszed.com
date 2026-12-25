import type { BuildFunctionId } from "../specimen-types";
import { SpecimenButton, SpecimenPanel } from "../modules/primitives";

type OtherFunctionId = "other-interface" | "other-automation" | "other-integration" | "other-prototype" | "other-existing" | "other-describe";

function getOtherFunction(id?: BuildFunctionId): OtherFunctionId {
  switch (id) {
    case "other-automation":
    case "other-integration":
    case "other-prototype":
    case "other-existing":
    case "other-describe":
      return id;
    default:
      return "other-interface";
  }
}

const COPY: Record<OtherFunctionId, [string, string]> = {
  "other-interface": ["Focused interface", "A small interface built around one clear task."],
  "other-automation": ["Automation", "Turn a repetitive workflow into a focused tool."],
  "other-integration": ["Integration", "Connect existing services around one clear job."],
  "other-prototype": ["Prototype", "Turn the idea into something usable and testable."],
  "other-existing": ["Focused improvement", "Improve one useful part of something that already exists."],
  "other-describe": ["Your MVP", "Describe what you need and keep the first version focused."],
};

export function OtherComposition({ buildFunction }: { buildFunction?: BuildFunctionId }) {
  const functionId = getOtherFunction(buildFunction);
  const copy = COPY[functionId];

  return (
    <div className="grid min-h-full min-w-0 grid-cols-1 gap-3 px-3 py-3 @min-[480px]:h-full @min-[480px]:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] @min-[480px]:gap-5 @min-[480px]:px-5">
      <div className="flex min-w-0 flex-col justify-center">
        <span className="text-[clamp(10px,1.35cqw,13px)] font-semibold uppercase tracking-[0.14em] text-[var(--specimen-muted)]">MVP</span>
        <h3 className="mt-1 text-[clamp(20px,3.2cqw,32px)] font-semibold leading-none tracking-[-0.04em]">{copy[0]}</h3>
        <p className="mt-1.5 text-[clamp(10px,1.35cqw,13px)] leading-relaxed text-[var(--specimen-muted)]">{copy[1]}</p>
      </div>
      <SpecimenPanel><div className="flex h-full flex-col justify-between"><div><span className="text-[clamp(10px,1.35cqw,13px)] text-[var(--specimen-muted)]">Northstar / MVP</span><div className="mt-2 h-1.5 w-4/5 rounded-full bg-[var(--specimen-soft)]" /><div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-[var(--specimen-soft)]" /></div><SpecimenButton>Continue</SpecimenButton></div></SpecimenPanel>
    </div>
  );
}
