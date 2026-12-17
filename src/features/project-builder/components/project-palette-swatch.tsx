import type { ColorId } from "../domain/types";
import { COLOR_ACCENTS, PREVIEW_PALETTES } from "../preview/palette/preview-palette";
import { getSpecimenStyle } from "../preview/specimen/specimen-tokens";

export function ProjectPaletteSwatch({ color }: { color: ColorId }) {
  const palette = PREVIEW_PALETTES[color];
  const style = getSpecimenStyle(undefined, color);

  return (
    <span
      aria-hidden="true"
      className="flex h-9 items-stretch gap-0.5 overflow-hidden rounded-sm border border-black/10 p-1"
      style={{ backgroundColor: style["--specimen-canvas"] }}
    >
      {COLOR_ACCENTS.map((accent) => (
        <span
          key={accent}
          className="h-full min-w-0 flex-1 rounded-[2px]"
          style={{ backgroundColor: palette[accent] }}
        />
      ))}
    </span>
  );
}
