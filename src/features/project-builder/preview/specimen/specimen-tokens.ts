import type { CSSProperties } from "react";
import type { AppearanceId, ColorAccentId, ColorId } from "./specimen-types";
import { getPreviewAppearance } from "../appearance/preview-appearance";
import {
  getPreviewAccent,
  getPreviewAccentForeground,
  getPreviewPalette,
} from "../palette/preview-palette";

export type SpecimenStyle = CSSProperties & {
  "--specimen-canvas": string;
  "--specimen-surface": string;
  "--specimen-raised": string;
  "--specimen-fg": string;
  "--specimen-muted": string;
  "--specimen-border": string;
  "--specimen-accent": string;
  "--specimen-accent-fg": string;
};

const SEMANTIC_COLORS: Record<
  ColorId,
  Pick<
    SpecimenStyle,
    | "--specimen-canvas"
    | "--specimen-surface"
    | "--specimen-raised"
    | "--specimen-fg"
    | "--specimen-muted"
    | "--specimen-border"
  >
> = {
  neutral: {
    "--specimen-canvas": "#f3f0e8",
    "--specimen-surface": "#ebe7dc",
    "--specimen-raised": "#faf8f2",
    "--specimen-fg": "#1c1c1a",
    "--specimen-muted": "#6f6b62",
    "--specimen-border": "#d3cec1",
  },
  monochrome: {
    "--specimen-canvas": "#f4f4f2",
    "--specimen-surface": "#e8e8e5",
    "--specimen-raised": "#ffffff",
    "--specimen-fg": "#151515",
    "--specimen-muted": "#6d6d69",
    "--specimen-border": "#d2d2ce",
  },
  warm: {
    "--specimen-canvas": "#f3eadc",
    "--specimen-surface": "#eadac6",
    "--specimen-raised": "#fbf4e9",
    "--specimen-fg": "#33251d",
    "--specimen-muted": "#806958",
    "--specimen-border": "#d9c2aa",
  },
  cool: {
    "--specimen-canvas": "#e8eff3",
    "--specimen-surface": "#dce7ed",
    "--specimen-raised": "#f6fafc",
    "--specimen-fg": "#18262e",
    "--specimen-muted": "#627985",
    "--specimen-border": "#c3d2da",
  },
  colorful: {
    "--specimen-canvas": "#f4eaf1",
    "--specimen-surface": "#e9dce8",
    "--specimen-raised": "#fff8fc",
    "--specimen-fg": "#30232e",
    "--specimen-muted": "#806c7c",
    "--specimen-border": "#dac4d5",
  },
  brand: {
    "--specimen-canvas": "#f2ede2",
    "--specimen-surface": "#e8dfcf",
    "--specimen-raised": "#fbf7ef",
    "--specimen-fg": "#29251d",
    "--specimen-muted": "#766c59",
    "--specimen-border": "#d5c9b5",
  },
};

export function getSpecimenStyle(
  appearance?: AppearanceId,
  color?: ColorId,
  colorAccent: ColorAccentId = "primary",
): SpecimenStyle {
  const resolvedColor = color ?? "neutral";

  return {
    ...getPreviewPalette(color),
    ...getPreviewAppearance(appearance),
    ...SEMANTIC_COLORS[resolvedColor],
    "--specimen-accent": getPreviewAccent(resolvedColor, colorAccent),
    "--specimen-accent-fg": getPreviewAccentForeground(resolvedColor, colorAccent),
  };
}
