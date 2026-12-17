import type { BuildFunctionId } from "../specimen-types";
import { SpecimenButton, SpecimenInput, SpecimenPanel } from "../modules/primitives";

type WebAppFunctionId = "dashboard" | "customer-portal" | "internal-tool" | "data-manager" | "booking-scheduling" | "tracker-workflow";

function getWebAppFunction(id?: BuildFunctionId): WebAppFunctionId {
  switch (id) {
    case "customer-portal":
    case "internal-tool":
    case "data-manager":
    case "booking-scheduling":
    case "tracker-workflow":
      return id;
    default:
      return "dashboard";
  }
}

const COPY: Record<WebAppFunctionId, [string, string, string]> = {
  dashboard: ["Overview", "Monitor performance across your workspace.", "Export report"],
  "customer-portal": ["Your workspace", "Manage your account, projects and documents.", "New request"],
  "internal-tool": ["Operations", "Coordinate work across your team.", "Create task"],
  "data-manager": ["Records", "Organize and manage your information.", "New record"],
  "booking-scheduling": ["Appointments", "Manage availability and upcoming bookings.", "New booking"],
  "tracker-workflow": ["Workflow", "Track work from planning to completion.", "Create item"],
};

const RECORDS = [
  ["Northstar", "Operations", "Active"],
  ["Atlas", "Development", "Active"],
  ["Signal", "Research", "In review"],
  ["Meridian", "Design", "Active"],
  ["Vertex", "Development", "Completed"],
  ["Horizon", "Operations", "In review"],
] as const;

export function WebAppComposition({ buildFunction }: { buildFunction?: BuildFunctionId }) {
  const id = getWebAppFunction(buildFunction);
  const [title, description, action] = COPY[id];

  return (
    <div className="specimen-app grid min-h-full grid-cols-1 @min-[540px]:grid-cols-[minmax(100px,22%)_minmax(0,1fr)]">
      <aside className="specimen-app-sidebar hidden border-r border-[var(--specimen-border)] bg-[var(--specimen-surface)] p-3 @min-[540px]:block">
        <p className="mb-5 text-xs font-semibold uppercase tracking-wider text-[var(--specimen-muted)]">Workspace</p>
        <div className="space-y-2 text-xs">
          <div className="rounded-[var(--preview-radius-small)] bg-[var(--specimen-accent)] p-2 font-semibold text-[var(--specimen-accent-fg)]">{title}</div>
          {["Activity", "Documents", "Settings"].map((item) => <div key={item} className="px-2 py-2">{item}</div>)}
        </div>
      </aside>
      <main className="specimen-app-main min-w-0 space-y-5 p-[clamp(16px,3cqw,32px)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="specimen-headline text-[clamp(24px,4cqw,42px)] font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--specimen-muted)]">{description}</p>
          </div>
          <SpecimenButton>{action}</SpecimenButton>
        </div>
        <WebAppVariant id={id} />
      </main>
    </div>
  );
}

function Metrics({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="specimen-metrics grid grid-cols-2 gap-3 @min-[680px]:grid-cols-3">
      {items.map(([label, value]) => (
        <SpecimenPanel key={label}>
          <p className="text-xs text-[var(--specimen-muted)]">{label}</p>
          <strong className="specimen-headline mt-2 block text-[clamp(22px,4cqw,40px)]">{value}</strong>
        </SpecimenPanel>
      ))}
    </div>
  );
}

function Records() {
  return (
    <SpecimenPanel>
      <SpecimenInput label="Search records" />
      <div className="mt-4 divide-y divide-[var(--specimen-border)] text-xs">
        <div className="grid grid-cols-3 gap-2 py-3 font-semibold text-[var(--specimen-muted)]"><span>Name</span><span>Category</span><span>Status</span></div>
        {RECORDS.map(([name, category, status]) => (
          <div key={name} className="grid grid-cols-3 items-center gap-2 py-4">
            <span className="font-medium">{name}</span>
            <span className="break-words text-[var(--specimen-muted)]">{category}</span>
            <span className="break-words">{status}</span>
          </div>
        ))}
      </div>
    </SpecimenPanel>
  );
}

function ActivityChart() {
  return (
    <SpecimenPanel>
      <h4 className="text-sm font-semibold">Activity overview</h4>
      <p className="mt-1 text-xs text-[var(--specimen-muted)]">Last seven days</p>
      <div className="mt-6 flex h-36 items-end gap-3 border-b border-[var(--specimen-border)]">
        {[42, 68, 51, 79, 64, 86, 95].map((value, index) => <div key={index} className="flex-1 rounded-t-[var(--preview-radius-small)] bg-[var(--specimen-accent)]" style={{ height: `${value}%` }} />)}
      </div>
      <div className="mt-3 grid grid-cols-7 text-center text-xs text-[var(--specimen-muted)]">{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={index}>{day}</span>)}</div>
    </SpecimenPanel>
  );
}

function Workflow() {
  return (
    <div className="grid gap-3 @min-[680px]:grid-cols-3">
      {["Planned", "In progress", "Completed"].map((status, index) => (
        <div key={status} className="space-y-3 rounded-[var(--preview-radius)] bg-[var(--specimen-surface)] p-3">
          <h4 className="text-xs font-semibold">{status}</h4>
          {RECORDS.slice(index * 2, index * 2 + 2).map(([name, category]) => (
            <SpecimenPanel key={name}><p className="text-sm font-semibold">{name}</p><p className="mt-2 text-xs text-[var(--specimen-muted)]">{category}</p></SpecimenPanel>
          ))}
        </div>
      ))}
    </div>
  );
}

function WebAppVariant({ id }: { id: WebAppFunctionId }) {
  switch (id) {
    case "data-manager":
      return <><Metrics items={[["Total records", "248"], ["Active", "186"], ["In review", "62"]]} /><Records /></>;
    case "tracker-workflow":
    case "internal-tool":
      return <><Metrics items={[["Planned", "12"], ["In progress", "8"], ["Completed", "24"]]} /><Workflow /></>;
    case "booking-scheduling":
      return <><Metrics items={[["Upcoming", "12"], ["Confirmed", "8"], ["Available", "16"]]} /><SpecimenPanel><h4 className="mb-4 text-sm font-semibold">Available appointments</h4><div className="grid grid-cols-2 gap-3 @min-[680px]:grid-cols-3">{["09:00", "10:30", "13:00", "15:30", "17:00", "18:30"].map((time) => <span key={time} className="rounded-[var(--preview-radius-small)] border border-[var(--specimen-border)] p-3 text-center text-xs">{time}</span>)}</div></SpecimenPanel></>;
    case "customer-portal":
      return <><Metrics items={[["Projects", "4"], ["Open requests", "2"], ["Documents", "18"]]} /><SpecimenPanel><h4 className="text-sm font-semibold">Recent documents</h4>{["Project overview", "Service agreement", "Monthly report"].map((name) => <div key={name} className="border-b border-[var(--specimen-border)] py-4 text-xs">{name}</div>)}</SpecimenPanel></>;
    default:
      return <><Metrics items={[["Total activity", "1,284"], ["Active users", "248"], ["Completion", "94%"]]} /><ActivityChart /><Records /></>;
  }
}
