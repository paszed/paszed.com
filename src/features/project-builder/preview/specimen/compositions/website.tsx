import type { BuildFunctionId } from "../specimen-types";
import { SpecimenButton, SpecimenInput, SpecimenPanel } from "../modules/primitives";

const COPY = {
  "business-presence": ["Built with purpose", "Thoughtful solutions for ambitious businesses.", "Discover our work"],
  portfolio: ["Selected work", "A collection of ideas brought to life.", "Explore projects"],
  "product-service-site": ["Made for what matters", "Discover a better approach to everyday challenges.", "Explore the offering"],
  directory: ["Find the right connection", "Discover people, resources and opportunities.", "Browse directory"],
  "information-site": ["Knowledge, made accessible", "Useful perspectives and practical resources.", "Explore resources"],
  "website-lead-generation": ["Build something better", "Tell us what you need. We will help you find the right solution.", "Get in touch"],
  "website-registration": ["Your next chapter starts here", "Join a community built around shared ambition.", "Create an account"],
  "website-other": ["A new perspective", "An experience designed around what matters.", "Discover more"],
} as const;

type WebsiteFunctionId = keyof typeof COPY;

function getWebsiteFunction(id?: BuildFunctionId): WebsiteFunctionId {
  if (id && Object.prototype.hasOwnProperty.call(COPY, id)) {
    return id as WebsiteFunctionId;
  }
  return "business-presence";
}

export function WebsiteComposition({ buildFunction }: { buildFunction?: BuildFunctionId }) {
  const id = getWebsiteFunction(buildFunction);
  const [headline, description, action] = COPY[id];

  return (
    <div className="flex min-h-full flex-col">
      <section className="grid items-center gap-[5cqw] px-[4cqw] py-[7cqw] @min-[520px]:grid-cols-2">
        <div className="min-w-0">
          <span className="text-[clamp(10px,1.4cqw,14px)] font-medium uppercase tracking-[0.16em] text-[var(--specimen-muted)]">Northstar</span>
          <h3 className="specimen-headline mt-4 text-[clamp(28px,6cqw,72px)] font-[var(--preview-font-weight)] leading-[1.05] tracking-[var(--preview-letter-spacing)]">
            {headline}
          </h3>
          <p className="mt-4 max-w-[36ch] text-[clamp(12px,1.8cqw,18px)] leading-relaxed text-[var(--specimen-muted)]">{description}</p>
          <div className="mt-6"><SpecimenButton>{action}</SpecimenButton></div>
        </div>
        <WebsiteFeature id={id} />
      </section>

      <section className="border-y border-[var(--specimen-border)] px-[4cqw] py-[4cqw]">
        <div className="grid gap-4 @min-[420px]:grid-cols-3">
          {["Strategy", "Experience", "Delivery"].map((item, index) => (
            <div key={item} className="min-w-0">
              <span className="font-mono text-[10px] text-[var(--specimen-muted)]">0{index + 1}</span>
              <h4 className="mt-2 text-[clamp(14px,2.4cqw,24px)] font-semibold">{item}</h4>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-1 flex-col justify-center px-[4cqw] py-[5cqw]">
        <h4 className="specimen-headline text-[clamp(22px,3.8cqw,42px)] font-semibold tracking-tight">Designed around you</h4>
        <p className="mt-3 max-w-[48ch] text-[clamp(11px,1.6cqw,16px)] leading-relaxed text-[var(--specimen-muted)]">A clear approach, considered details and a commitment to meaningful results.</p>
      </section>

      <footer className="flex justify-between border-t border-[var(--specimen-border)] px-[4cqw] py-4 text-[clamp(10px,1.3cqw,13px)] text-[var(--specimen-muted)]">
        <span>Northstar</span>
        <span>Contact</span>
      </footer>
    </div>
  );
}

function WebsiteFeature({ id }: { id: WebsiteFunctionId }) {
  if (id === "website-lead-generation" || id === "website-registration") {
    return (
      <SpecimenPanel>
        <h4 className="text-[clamp(18px,3cqw,28px)] font-semibold">
          {id === "website-lead-generation" ? "Start a conversation" : "Join Northstar"}
        </h4>
        <div className="mt-5 grid gap-3">
          <SpecimenInput label="Name" />
          <SpecimenInput label="Email address" />
          <SpecimenInput label={id === "website-lead-generation" ? "Your project" : "Password"} />
          <SpecimenButton>{id === "website-lead-generation" ? "Send inquiry" : "Register"}</SpecimenButton>
        </div>
      </SpecimenPanel>
    );
  }

  if (id === "directory") {
    return (
      <SpecimenPanel>
        <SpecimenInput label="Search directory" />
        <div className="mt-4 divide-y divide-[var(--specimen-border)]">
          {["Design", "Engineering", "Operations"].map((item) => (
            <div key={item} className="py-4 text-sm font-medium">{item}</div>
          ))}
        </div>
      </SpecimenPanel>
    );
  }

  return (
    <div aria-hidden="true" className="relative aspect-square overflow-hidden rounded-[var(--preview-radius)] bg-[var(--specimen-surface)]">
      <div className="absolute inset-[12%] border border-[var(--specimen-muted)]" />
      <div className="absolute inset-y-[22%] left-[22%] right-[36%] bg-[var(--specimen-accent)]" />
      <div className="absolute inset-y-[36%] left-[36%] right-[22%] border border-[var(--specimen-fg)] bg-[var(--specimen-raised)]" />
      <div className="absolute bottom-[8%] right-[8%] font-mono text-xs tracking-widest">NORTHSTAR</div>
    </div>
  );
}
