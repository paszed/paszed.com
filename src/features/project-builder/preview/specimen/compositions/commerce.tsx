import type { BuildFunctionId } from "../specimen-types";
import type { ProjectCapabilityId } from "../../../domain/types";
import { SpecimenButton, SpecimenPanel } from "../modules/primitives";

const products = [
  ["Studio essentials", "€49"],
  ["Everyday collection", "€89"],
  ["Signature edition", "€129"],
] as const;

const services = [
  ["Consultation", "€90"],
  ["Individual session", "€150"],
  ["Complete package", "€290"],
] as const;

export function CommerceComposition({
  buildFunction,
  capabilities,
}: {
  buildFunction?: BuildFunctionId;
  capabilities: readonly ProjectCapabilityId[];
}) {
  const serviceStore = buildFunction === "store-services";
  const enquiry = buildFunction === "store-enquiry";
  const items = serviceStore ? services : products;

  return (
    <div className="min-h-full space-y-5 p-[4cqw]">
      <section className="rounded-[var(--preview-radius)] bg-[var(--specimen-surface)] p-[6cqw]">
        <p className="text-xs uppercase tracking-widest text-[var(--specimen-muted)]">
          Northstar Store
        </p>
        <h3 className="specimen-headline mt-3 text-[clamp(24px,5cqw,52px)] font-[var(--preview-font-weight)] leading-tight">
          {serviceStore ? "Find the right service" : "Considered essentials"}
        </h3>
        <p className="mt-2 text-sm text-[var(--specimen-muted)]">
          {serviceStore
            ? "Explore services designed around your needs."
            : "Discover our latest collection."}
        </p>
        <div className="mt-4">
          <SpecimenButton>{enquiry ? "Request information" : "Explore collection"}</SpecimenButton>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 @min-[520px]:grid-cols-3">
        {items.map(([name, price], index) => (
          <article key={name} className="min-w-0 overflow-hidden rounded-[var(--preview-radius)] border border-[var(--specimen-border)] bg-[var(--specimen-raised)]">
            <div aria-hidden="true" className="relative aspect-square bg-[var(--specimen-surface)]">
              <div
                className="absolute inset-[22%] rounded-[var(--preview-radius)] bg-[var(--specimen-accent)]"
                style={{ opacity: 0.4 + index * 0.25 }}
              />
            </div>
            <div className="space-y-2 p-3">
              <h4 className="break-words text-xs font-semibold">{name}</h4>
              <p className="text-sm font-bold">{price}</p>
              <SpecimenButton>{serviceStore ? "View service" : "View product"}</SpecimenButton>
            </div>
          </article>
        ))}
      </section>

      {capabilities.includes("cart-checkout") || capabilities.includes("payments") ? (
        <SpecimenPanel>
          <h4 className="text-sm font-semibold">Order summary</h4>
          <div className="my-4 flex justify-between text-sm">
            <span>{items[0][0]}</span>
            <strong>{items[0][1]}</strong>
          </div>
          <SpecimenButton>Checkout</SpecimenButton>
        </SpecimenPanel>
      ) : null}

      {capabilities.includes("subscriptions") ? (
        <SpecimenPanel>
          <h4 className="text-sm font-semibold">Membership</h4>
          <p className="my-3 text-xs text-[var(--specimen-muted)]">
            Recurring access to the collection.
          </p>
          <SpecimenButton>View membership</SpecimenButton>
        </SpecimenPanel>
      ) : null}
    </div>
  );
}
