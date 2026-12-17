import type {
  AppearanceId,
  BuildFunctionId,
  BuildTypeId,
  ColorAccentId,
  ColorId,
} from "./specimen-types";
import type { ProjectCapabilityId } from "../../domain/types";
import { CommerceComposition } from "./compositions/commerce";
import { MobileAppComposition } from "./compositions/mobile-app";
import { CalculatorComposition } from "./compositions/calculator";
import { OtherComposition } from "./compositions/other";
import { FormComposition } from "./compositions/form";
import { LandingComposition } from "./compositions/landing";
import { WebAppComposition } from "./compositions/web-app";
import { WebsiteComposition } from "./compositions/website";
import { SpecimenShell } from "./specimen-shell";
import { getSpecimenStyle } from "./specimen-tokens";
import "./specimen-appearance.css";

type SpecimenProps = {
  buildType: BuildTypeId;
  capabilities?: readonly ProjectCapabilityId[];
  buildFunction?: BuildFunctionId;
  appearance?: AppearanceId;
  color?: ColorId;
  colorAccent?: ColorAccentId;
};

export function Specimen({
  buildType,
  buildFunction,
  appearance,
  color,
  colorAccent,
  capabilities = [],
}: SpecimenProps) {
  return (
    <div
      data-build={buildType}
      data-appearance={appearance}
      data-color={color}
      style={getSpecimenStyle(appearance, color, colorAccent)}
      className="relative isolate h-full w-full min-h-0 min-w-0 overflow-hidden rounded-[var(--preview-radius)] border border-[var(--specimen-border)] transition-[background-color,border-color,border-radius] duration-200 ease-out"
    >
      {buildType === "mobile-app" ? (
        <MobileAppComposition buildFunction={buildFunction} capabilities={capabilities} />
      ) : (
        <SpecimenShell>
          {buildType === "commerce" ? (
            <CommerceComposition buildFunction={buildFunction} capabilities={capabilities} />
          ) : (
            <Composition buildType={buildType} buildFunction={buildFunction} />
          )}
        </SpecimenShell>
      )}
    </div>
  );
}

function Composition({
  buildType,
  buildFunction,
}: {
  buildType: Exclude<BuildTypeId, "commerce" | "mobile-app">;
  buildFunction?: BuildFunctionId;
}) {
  switch (buildType) {
    case "landing-page":
      return <LandingComposition buildFunction={buildFunction} />;

    case "website":
      return <WebsiteComposition buildFunction={buildFunction} />;

    case "web-app":
      return <WebAppComposition buildFunction={buildFunction} />;

    case "other":
      return <OtherComposition buildFunction={buildFunction} />;

    case "form":
      return <FormComposition buildFunction={buildFunction} />;

    case "calculator":
      return <CalculatorComposition buildFunction={buildFunction} />;
  }
}
