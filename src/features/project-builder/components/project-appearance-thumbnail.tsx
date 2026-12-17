import type { AppearanceId } from "../domain/types";

const styles = {
  minimal: { bg: "#f4f3ef", fg: "#222222", accent: "#b9b9b2", font: "sans-serif", weight: 400, radius: 1 },
  bold: { bg: "#191919", fg: "#ffffff", accent: "#e9c34b", font: "sans-serif", weight: 900, radius: 0 },
  warm: { bg: "#efe2d2", fg: "#634332", accent: "#bf8864", font: "Georgia, serif", weight: 400, radius: 8 },
  technical: { bg: "#17212b", fg: "#c5e0ed", accent: "#568da8", font: "monospace", weight: 500, radius: 1 },
  playful: { bg: "#f5e5f1", fg: "#533d76", accent: "#bc9ce0", font: "sans-serif", weight: 700, radius: 12 },
  editorial: { bg: "#f2eee5", fg: "#29241e", accent: "#a99c83", font: "Georgia, serif", weight: 400, radius: 0 },
} satisfies Record<AppearanceId, {
  bg: string; fg: string; accent: string; font: string; weight: number; radius: number;
}>;

export function ProjectAppearanceThumbnail({ appearance }: { appearance: AppearanceId }) {
  const style = styles[appearance];

  return (
    <svg aria-hidden="true" viewBox="0 0 120 76" className="block h-auto w-full rounded-sm">
      <rect width="120" height="76" fill={style.bg} />
      <rect x="9" y="9" width="18" height="3" rx="1" fill={style.fg} />
      <path d="M88 10h8m5 0h10" stroke={style.fg} opacity=".45" />
      <path d="M9 19h102" stroke={style.fg} opacity=".15" />
      <text x="9" y="40" fill={style.fg} fontFamily={style.font} fontWeight={style.weight} fontSize="23">Aa</text>
      <rect x="9" y="47" width="43" height="2" fill={style.fg} opacity=".4" />
      <rect x="9" y="53" width="32" height="2" fill={style.fg} opacity=".25" />
      <rect x="9" y="61" width="25" height="7" rx={style.radius / 2} fill={style.accent} />
      <rect x="66" y="27" width="45" height="41" rx={style.radius} fill={style.accent} opacity=".35" />
      <rect x="76" y="35" width="25" height="25" rx={style.radius} fill={style.accent} />
    </svg>
  );
}
