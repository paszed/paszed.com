import type { ReactNode } from "react";
import type { BuildFunctionId } from "../specimen-types";
import { SpecimenButton, SpecimenInput, SpecimenPanel } from "../modules/primitives";

type FormFunctionId =
  | "contact-information"
  | "application-information"
  | "onboarding"
  | "request"
  | "signup"
  | "questionnaire";

function getFormFunction(id?: BuildFunctionId): FormFunctionId {
  switch (id) {
    case "application-information":
    case "onboarding":
    case "request":
    case "signup":
    case "questionnaire":
      return id;
    default:
      return "contact-information";
  }
}

const COPY: Record<FormFunctionId, [string, string]> = {
  "contact-information": ["Your details.", "The essentials we need to reach you."],
  "application-information": ["Apply to Northstar.", "Tell us about your experience."],
  onboarding: ["Share onboarding.", "Tell us what we need to get you set up."],
  request: ["Make a request.", "Give us the context we need to help."],
  signup: ["Create your account.", "A simple start with the essentials."],
  questionnaire: ["A few questions.", "Work through one focused step at a time."],
};

export function FormComposition({ buildFunction }: { buildFunction?: BuildFunctionId }) {
  const functionId = getFormFunction(buildFunction);
  const copy = COPY[functionId];

  return (
    <div className="grid min-h-full min-w-0 grid-cols-1 gap-3 px-3 py-3 @min-[480px]:h-full @min-[480px]:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] @min-[480px]:gap-5 @min-[480px]:px-5">
      <div className="flex min-w-0 flex-col justify-center">
        <span className="text-[clamp(10px,1.35cqw,13px)] font-semibold uppercase tracking-[0.14em] text-[var(--specimen-muted)]">
          Form
        </span>
        <h3 className="mt-1 text-[clamp(20px,3.2cqw,32px)] font-semibold leading-none tracking-[-0.04em]">{copy[0]}</h3>
        <p className="mt-1.5 text-[clamp(10px,1.35cqw,13px)] leading-relaxed text-[var(--specimen-muted)]">{copy[1]}</p>
      </div>

      <FormVariant id={functionId} />
    </div>
  );
}

function FormVariant({ id }: { id: FormFunctionId }) {
  switch (id) {
    case "application-information":
      return <ApplicationForm />;
    case "onboarding":
      return <OnboardingForm />;
    case "request":
      return <RequestForm />;
    case "signup":
      return <SignupForm />;
    case "questionnaire":
      return <Questionnaire />;
    default:
      return <ContactForm />;
  }
}

function FormShell({ children }: { children: ReactNode }) {
  return <SpecimenPanel>{children}</SpecimenPanel>;
}

function ContactForm() {
  return (
    <FormShell>
      <div className="grid grid-cols-2 gap-2">
        <SpecimenInput label="Full name" />
        <SpecimenInput label="Email" />
        <SpecimenInput label="Phone" />
        <SpecimenInput label="Company" />
      </div>
      <FormFooter label="Save details" meta="3 required" />
    </FormShell>
  );
}

function ApplicationForm() {
  return (
    <FormShell>
      <div className="grid grid-cols-2 gap-2">
        <SpecimenInput label="Role" />
        <SpecimenInput label="Experience" />
        <div className="col-span-2"><SpecimenInput label="Portfolio URL" /></div>
      </div>
      <FormFooter label="Apply" meta="Application" />
    </FormShell>
  );
}

function OnboardingForm() {
  return (
    <FormShell>
      <div className="grid grid-cols-2 gap-2">
        <SpecimenInput label="Company name" />
        <SpecimenInput label="Role" />
      </div>
      <div className="mt-2"><SpecimenInput label="What do you need help with?" /></div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--specimen-surface)]">
        <div className="h-full w-4/5 bg-[var(--specimen-accent)]" />
      </div>
      <FormFooter label="Complete setup" meta="4 / 5" />
    </FormShell>
  );
}

function RequestForm() {
  return (
    <FormShell>
      <div className="grid grid-cols-2 gap-2">
        <SpecimenInput label="Request type" />
        <SpecimenInput label="Priority" />
        <div className="col-span-2"><SpecimenInput label="Details" /></div>
      </div>
      <FormFooter label="Submit request" meta="Request" />
    </FormShell>
  );
}

function SignupForm() {
  return (
    <FormShell>
      <div className="grid gap-2">
        <SpecimenInput label="Email address" />
        <SpecimenInput label="Password" />
      </div>
      <FormFooter label="Create account" meta="Secure signup" />
    </FormShell>
  );
}

function Questionnaire() {
  return (
    <FormShell>
      <div className="flex items-center justify-between">
        <span className="text-[clamp(10px,1.35cqw,13px)] font-semibold">What matters most?</span>
        <span className="text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">2 of 5</span>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--specimen-surface)]">
        <div className="h-full w-2/5 bg-[var(--specimen-accent)]" />
      </div>
      <div className="mt-2 grid grid-cols-3 gap-1.5">
        {["Speed", "Quality", "Flexibility"].map((answer, index) => (
          <span key={answer} className={["rounded-[var(--preview-radius-small)] border px-2 py-2 text-center text-[clamp(9px,1.15cqw,11px)] font-medium", index === 1 ? "border-[var(--specimen-accent)] bg-[var(--specimen-surface)]" : "border-[var(--specimen-border)]"].join(" ")}>{answer}</span>
        ))}
      </div>
      <FormFooter label="Next" meta="Questionnaire" />
    </FormShell>
  );
}

function FormFooter({ label, meta }: { label: string; meta: string }) {
  return (
    <div className="mt-2 flex items-center justify-between">
      <span className="text-[clamp(9px,1.15cqw,11px)] text-[var(--specimen-muted)]">{meta}</span>
      <SpecimenButton>{label}</SpecimenButton>
    </div>
  );
}
