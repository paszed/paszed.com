import { getContrastForeground } from "@/lib/color/get-contrast-foreground";
import type { CSSProperties } from "react";
import type { ColorAccentId, ColorId } from "../specimen/specimen-types";

export type PreviewPalette = {
  primary: string;
  secondary: string;
  tertiary: string;
  quaternary: string;
  surface: string;
  muted: string;
  border: string;
};

export const PREVIEW_PALETTES: Record<ColorId, PreviewPalette> = {
  neutral: {
    primary: "#d6d1c7",
    secondary: "#8f8a80",
    tertiary: "#aaa49a",
    quaternary: "#5f5b54",
    surface: "#24231f",
    muted: "#716e67",
    border: "#46433d",
  },
  monochrome: {
    primary: "#f0f0ed",
    secondary: "#a3a3a0",
    tertiary: "#737371",
    quaternary: "#30302f",
    surface: "#1d1d1c",
    muted: "#686866",
    border: "#41413f",
  },
  warm: {
    primary: "#d69a58",
    secondary: "#a65f46",
    tertiary: "#c47b5d",
    quaternary: "#7f4938",
    surface: "#2b211c",
    muted: "#806452",
    border: "#594438",
  },
  cool: {
    primary: "#79a9c7",
    secondary: "#527d9b",
    tertiary: "#6f91a8",
    quaternary: "#365f78",
    surface: "#1d252b",
    muted: "#596d79",
    border: "#394b56",
  },
  colorful: {
    primary: "#df7f98",
    secondary: "#7ca6d8",
    tertiary: "#aa83c6",
    quaternary: "#d59a62",
    surface: "#28222b",
    muted: "#8f758d",
    border: "#554657",
  },
  brand: {
    primary: "#c6a86b",
    secondary: "#88764f",
    tertiary: "#a68a55",
    quaternary: "#665538",
    surface: "#24231f",
    muted: "#716c60",
    border: "#49453d",
  },
};

export const COLOR_ACCENTS = [
  "primary",
  "secondary",
  "tertiary",
  "quaternary",
] as const satisfies readonly ColorAccentId[];

export type PreviewPaletteStyle = CSSProperties & {
  "--preview-primary": string;
  "--preview-secondary": string;
  "--preview-surface": string;
  "--preview-muted": string;
  "--preview-border": string;
};

export function getPreviewAccent(
  color: ColorId,
  accent: ColorAccentId = "primary",
) {
  return PREVIEW_PALETTES[color][accent];
}

export function getPreviewPalette(color?: ColorId): PreviewPaletteStyle {
  const palette = PREVIEW_PALETTES[color ?? "neutral"];

  return {
    "--preview-primary": palette.primary,
    "--preview-secondary": palette.secondary,
    "--preview-surface": palette.surface,
    "--preview-muted": palette.muted,
    "--preview-border": palette.border,
  };
}

export function getPreviewAccentForeground(
  color: ColorId,
  accent: ColorAccentId = "primary",
) {
  return getContrastForeground(getPreviewAccent(color, accent));
}
