import { Home, LayoutGrid, UserRound } from "lucide-react";
import type { BuildFunctionId } from "../specimen-types";
import type { ProjectCapabilityId } from "../../../domain/types";
import { SpecimenButton, SpecimenPanel } from "../modules/primitives";

interface Screen {
  title: string;
  description: string;
  items: readonly string[];
}

const overview: Screen = {
  title: "Overview",
  description: "Everything you need, in one place.",
  items: ["Recent activity", "Your workspace", "Latest updates"],
};

const screens: Partial<Record<BuildFunctionId, Screen>> = {
  "customer-portal": {
    title: "Your account",
    description: "Manage your activity and personal information.",
    items: ["Your projects", "Messages", "Documents"],
  },
  "data-manager": {
    title: "Records",
    description: "Access your information wherever you are.",
    items: ["Recent records", "Collections", "Saved items"],
  },
  "internal-tool": {
    title: "Your tasks",
    description: "Keep track of work throughout the day.",
    items: ["Today", "In progress", "Completed"],
  },
};

export function MobileAppComposition({
  buildFunction,
  capabilities,
}: {
  buildFunction?: BuildFunctionId;
  capabilities: readonly ProjectCapabilityId[];
}) {
  const screen = (buildFunction ? screens[buildFunction] : undefined) ?? overview;

  return (
    <div className="specimen-shell @container flex h-full min-h-0 min-w-0 items-center justify-center bg-[var(--specimen-surface)] p-3">
      <div className="flex h-full max-h-[620px] w-full max-w-[320px] flex-col overflow-hidden rounded-[2rem] border-[5px] border-[var(--specimen-fg)] bg-[var(--specimen-canvas)] text-[var(--specimen-fg)] shadow-lg">
        <div className="flex shrink-0 items-center justify-center py-2">
          <div aria-hidden="true" className="h-1 w-12 rounded-full bg-[var(--specimen-fg)]" />
        </div>

        <header className="flex shrink-0 items-center justify-between border-b border-[var(--specimen-border)] px-4 py-3">
          <span className="text-xs font-bold tracking-widest">NORTHSTAR</span>
          {capabilities.includes("authentication") ? (
            <UserRound aria-hidden="true" className="size-4" />
          ) : null}
        </header>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-4">
          <h3 className="specimen-headline text-2xl font-[var(--preview-font-weight)] leading-tight">
            {screen.title}
          </h3>
          <p className="text-xs leading-relaxed text-[var(--specimen-muted)]">
            {screen.description}
          </p>

          {screen.items.map((item, index) => (
            <SpecimenPanel key={item}>
              <span className="text-xs font-semibold">{item}</span>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--specimen-surface)]">
                <div
                  className="h-full rounded-full bg-[var(--specimen-accent)]"
                  style={{ width: `${45 + index * 20}%` }}
                />
              </div>
            </SpecimenPanel>
          ))}

          {capabilities.includes("payments") ? (
            <SpecimenPanel>
              <p className="mb-3 text-xs font-medium">Payments</p>
              <SpecimenButton>View payment methods</SpecimenButton>
            </SpecimenPanel>
          ) : null}

          {capabilities.includes("subscriptions") ? (
            <SpecimenButton>Manage membership</SpecimenButton>
          ) : null}
        </div>

        <div className="flex shrink-0 justify-around border-t border-[var(--specimen-border)] px-2 py-3">
          {[Home, LayoutGrid, UserRound].map((Icon, index) => (
            <span key={index} className={index === 0
              ? "text-[var(--specimen-accent)]"
              : "text-[var(--specimen-muted)]"}
            >
              <Icon aria-hidden="true" className="size-5" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
