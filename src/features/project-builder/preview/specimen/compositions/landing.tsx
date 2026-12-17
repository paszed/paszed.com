import type { ReactNode } from "react";
import type { BuildFunctionId } from "../specimen-types";
import { HeroModule } from "../modules/hero";
import { SpecimenButton, SpecimenInput, SpecimenPanel } from "../modules/primitives";

type LandingFunctionId =
  | "present-product"
  | "present-service"
  | "collect-leads"
  | "validate-idea"
  | "drive-signups"
  | "announce-something";

function getLandingFunction(id?: BuildFunctionId): LandingFunctionId {
  switch (id) {
    case "present-service":
    case "collect-leads":
    case "validate-idea":
    case "drive-signups":
    case "announce-something":
      return id;
    default:
      return "present-product";
  }
}

export function LandingComposition({ buildFunction }: { buildFunction?: BuildFunctionId }) {
  const functionId = getLandingFunction(buildFunction);

  return (
    <div className="grid min-h-full grid-cols-1 items-center gap-[4cqw] p-[5cqw] @min-[520px]:grid-cols-[1.05fr_0.95fr]">
      <HeroModule />
      <div className="flex min-w-0 items-center">
        <LandingVariant id={functionId} />
      </div>
    </div>
  );
}

function LandingVariant({ id }: { id: LandingFunctionId }) {
  switch (id) {
    case "present-service":
      return <Service />;
    case "collect-leads":
      return <LeadCapture />;
    case "validate-idea":
      return <ValidateIdea />;
    case "drive-signups":
      return <Signup />;
    case "announce-something":
      return <Announcement />;
    default:
      return <Product />;
  }
}

function Product() {
  return (
    <Panel>
      <Eyebrow>Northstar One</Eyebrow>
      <div className="mt-2 flex items-end justify-between gap-3">
        <div>
          <span className="block text-[clamp(22px,3.6cqw,36px)] font-semibold tracking-[-0.045em]">One workspace.</span>
          <span className="mt-1 block text-[clamp(10px,1.35cqw,13px)] text-[var(--specimen-muted)]">Plan, build, and ship from one place.</span>
        </div>
        <span className="shrink-0 text-[clamp(16px,2.4cqw,24px)] font-semibold">€49</span>
      </div>
      <div className="mt-3"><SpecimenButton>View product</SpecimenButton></div>
    </Panel>
  );
}

function Service() {
  return (
    <Panel>
      <Eyebrow>What we do</Eyebrow>
      <div className="mt-2 space-y-1.5">
        <ServiceRow number="01" label="Strategy" />
        <ServiceRow number="02" label="Design" />
        <ServiceRow number="03" label="Delivery" />
      </div>
      <div className="mt-2 text-right text-[clamp(10px,1.35cqw,13px)] font-semibold text-[var(--specimen-accent)]">See the service</div>
    </Panel>
  );
}

function LeadCapture() {
  return (
    <Panel>
      <Eyebrow>Stay in the loop</Eyebrow>
      <p className="mt-2 text-[clamp(14px,2.0cqw,20px)] font-semibold tracking-[-0.025em]">Useful updates, occasionally.</p>
      <p className="mt-1 text-[clamp(9px,1.15cqw,11px)] leading-relaxed text-[var(--specimen-muted)]">Product notes and practical ideas. No noise.</p>
      <div className="mt-2 flex items-end gap-2">
        <div className="min-w-0 flex-1"><SpecimenInput label="Email address" /></div>
        <SpecimenButton>Join</SpecimenButton>
      </div>
    </Panel>
  );
}

function ValidateIdea() {
  return (
    <Panel>
      <Eyebrow>How it works</Eyebrow>
      <div className="mt-3 grid grid-cols-[auto_1fr] gap-x-2 gap-y-2">
        <Step number="01" label="Start with the problem" />
        <Step number="02" label="Remove the unnecessary" />
        <Step number="03" label="Ship what matters" />
      </div>
    </Panel>
  );
}

function Signup() {
  return (
    <Panel>
      <div className="flex items-center justify-between">
        <Eyebrow>Get started</Eyebrow>
        <span className="text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">Free to start</span>
      </div>
      <p className="mt-2 text-[clamp(15px,2.2cqw,22px)] font-semibold tracking-[-0.03em]">Create your workspace.</p>
      <div className="mt-2 grid gap-1.5">
        <SpecimenInput label="Work email" />
        <div className="flex items-center justify-between">
          <span className="text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">No card required</span>
          <SpecimenButton>Sign up</SpecimenButton>
        </div>
      </div>
    </Panel>
  );
}

function Announcement() {
  return (
    <div className="w-full overflow-hidden rounded-[var(--preview-radius)] border border-[var(--specimen-accent)] bg-[var(--specimen-raised)]">
      <div className="bg-[var(--specimen-accent)] px-3 py-1.5 text-[clamp(9px,1.15cqw,11px)] font-semibold uppercase tracking-[0.14em] text-[var(--specimen-accent-fg)]">
        New · September 2026
      </div>
      <div className="p-3">
        <p className="text-[clamp(18px,2.8cqw,28px)] font-semibold leading-none tracking-[-0.04em]">Northstar One is here.</p>
        <p className="mt-1.5 text-[clamp(10px,1.35cqw,13px)] leading-relaxed text-[var(--specimen-muted)]">A faster way to take work from idea to launch.</p>
        <div className="mt-2 text-[clamp(10px,1.35cqw,13px)] font-semibold text-[var(--specimen-accent)]">Read announcement</div>
      </div>
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <SpecimenPanel>{children}</SpecimenPanel>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-[clamp(9px,1.15cqw,11px)] font-semibold uppercase tracking-[0.14em] text-[var(--specimen-muted)]">{children}</span>;
}

function ServiceRow({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-[var(--specimen-border)] pb-1.5 last:border-0 last:pb-0">
      <span className="text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">{number}</span>
      <span className="text-[clamp(11px,1.5cqw,14px)] font-semibold">{label}</span>
    </div>
  );
}

function Step({ number, label }: { number: string; label: string }) {
  return (
    <>
      <span className="flex size-4 items-center justify-center rounded-full bg-[var(--specimen-accent)] text-[clamp(9px,1.15cqw,11px)] font-semibold text-[var(--specimen-accent-fg)]">{number}</span>
      <span className="self-center text-[clamp(10px,1.35cqw,13px)] font-medium">{label}</span>
    </>
  );
}
