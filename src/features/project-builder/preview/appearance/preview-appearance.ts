import type { CSSProperties } from "react";
import type { AppearanceId } from "../specimen/specimen-types";

export type PreviewAppearanceStyle = CSSProperties & {
  "--preview-radius": string;
  "--preview-radius-small": string;
  "--preview-gap": string;
  "--preview-letter-spacing": string;
  "--preview-font-weight": string;
  "--preview-content-width": string;
  "--preview-shadow": string;
  "--preview-button-radius": string;
  "--preview-panel-padding": string;
  "--preview-panel-border-width": string;
  "--preview-eyebrow-spacing": string;
  "--preview-button-weight": string;
  "--preview-surface-opacity": string;
};

export function getPreviewAppearance(
  appearance?: AppearanceId,
): PreviewAppearanceStyle {
  switch (appearance) {
    case "bold":
      return {
        "--preview-radius": "3px",
        "--preview-radius-small": "2px",
        "--preview-gap": "0.75rem",
        "--preview-letter-spacing": "-0.055em",
        "--preview-font-weight": "850",
        "--preview-content-width": "100%",
        "--preview-shadow": "0 8px 20px rgb(0 0 0 / 0.14)",
        "--preview-button-radius": "2px",
        "--preview-panel-padding": "0.625rem",
        "--preview-panel-border-width": "2px",
        "--preview-eyebrow-spacing": "0.16em",
        "--preview-button-weight": "750",
        "--preview-surface-opacity": "100%",
      };

    case "warm":
      return {
        "--preview-radius": "20px",
        "--preview-radius-small": "7px",
        "--preview-gap": "1rem",
        "--preview-letter-spacing": "-0.025em",
        "--preview-font-weight": "600",
        "--preview-content-width": "92%",
        "--preview-shadow": "0 8px 24px rgb(72 48 32 / 0.10)",
        "--preview-button-radius": "9px",
        "--preview-panel-padding": "0.875rem",
        "--preview-panel-border-width": "1px",
        "--preview-eyebrow-spacing": "0.10em",
        "--preview-button-weight": "600",
        "--preview-surface-opacity": "82%",
      };

    case "technical":
      return {
        "--preview-radius": "2px",
        "--preview-radius-small": "1px",
        "--preview-gap": "0.625rem",
        "--preview-letter-spacing": "-0.02em",
        "--preview-font-weight": "600",
        "--preview-content-width": "100%",
        "--preview-shadow": "none",
        "--preview-button-radius": "1px",
        "--preview-panel-padding": "0.625rem",
        "--preview-panel-border-width": "1px",
        "--preview-eyebrow-spacing": "0.20em",
        "--preview-button-weight": "650",
        "--preview-surface-opacity": "72%",
      };

    case "playful":
      return {
        "--preview-radius": "24px",
        "--preview-radius-small": "12px",
        "--preview-gap": "1rem",
        "--preview-letter-spacing": "-0.045em",
        "--preview-font-weight": "650",
        "--preview-content-width": "94%",
        "--preview-shadow": "0 10px 26px rgb(0 0 0 / 0.13)",
        "--preview-button-radius": "999px",
        "--preview-panel-padding": "0.875rem",
        "--preview-panel-border-width": "1px",
        "--preview-eyebrow-spacing": "0.08em",
        "--preview-button-weight": "700",
        "--preview-surface-opacity": "90%",
      };

    case "minimal":
      return {
        "--preview-radius": "6px",
        "--preview-radius-small": "4px",
        "--preview-gap": "0.875rem",
        "--preview-letter-spacing": "-0.035em",
        "--preview-font-weight": "600",
        "--preview-content-width": "92%",
        "--preview-shadow": "0 1px 2px rgb(0 0 0 / 0.06)",
        "--preview-button-radius": "4px",
        "--preview-panel-padding": "0.75rem",
        "--preview-panel-border-width": "1px",
        "--preview-eyebrow-spacing": "0.14em",
        "--preview-button-weight": "600",
        "--preview-surface-opacity": "55%",
      };

    case "editorial":
      return {
        "--preview-radius": "3px",
        "--preview-radius-small": "2px",
        "--preview-gap": "1.125rem",
        "--preview-letter-spacing": "-0.05em",
        "--preview-font-weight": "650",
        "--preview-content-width": "90%",
        "--preview-shadow": "0 1px 3px rgb(0 0 0 / 0.05)",
        "--preview-button-radius": "2px",
        "--preview-panel-padding": "0.75rem",
        "--preview-panel-border-width": "1px",
        "--preview-eyebrow-spacing": "0.22em",
        "--preview-button-weight": "650",
        "--preview-surface-opacity": "100%",
      };

    default:
      return {
        "--preview-radius": "6px",
        "--preview-radius-small": "4px",
        "--preview-gap": "0.875rem",
        "--preview-letter-spacing": "-0.035em",
        "--preview-font-weight": "600",
        "--preview-content-width": "92%",
        "--preview-shadow": "0 1px 2px rgb(0 0 0 / 0.06)",
        "--preview-button-radius": "4px",
        "--preview-panel-padding": "0.75rem",
        "--preview-panel-border-width": "1px",
        "--preview-eyebrow-spacing": "0.14em",
        "--preview-button-weight": "600",
        "--preview-surface-opacity": "55%",
      };

  }
}
