import type { CoverId } from "@/src/data/types";

const COVERS: Record<
  CoverId,
  { from: string; via: string; to: string; accent: string; motif: "grid" | "rings" | "slash" | "peaks" }
> = {
  "neon-city": { from: "#1a0533", via: "#7b1e6a", to: "#ff4d8d", accent: "#ffe08a", motif: "grid" },
  frost: { from: "#071824", via: "#1d4e6b", to: "#9be7ff", accent: "#e8fbff", motif: "peaks" },
  arena: { from: "#1a0b0b", via: "#7a1f1f", to: "#ff6a3d", accent: "#ffd2a8", motif: "slash" },
  forest: { from: "#07140f", via: "#1d4a32", to: "#8fbf6a", accent: "#e4f5c8", motif: "peaks" },
  circuit: { from: "#071018", via: "#123a4a", to: "#3ee0c4", accent: "#d7fff6", motif: "grid" },
  dusk: { from: "#140c18", via: "#3d2458", to: "#c9844a", accent: "#ffe1b8", motif: "rings" },
  ember: { from: "#1a0a08", via: "#8a2a12", to: "#ffb347", accent: "#fff1d0", motif: "slash" },
  ocean: { from: "#04141c", via: "#0d4d6b", to: "#4fd2ff", accent: "#d8f6ff", motif: "rings" },
  violet: { from: "#12081c", via: "#3d1d6e", to: "#b388ff", accent: "#f0e4ff", motif: "rings" },
  steel: { from: "#0c1014", via: "#2a3540", to: "#8aa0b5", accent: "#e8eef4", motif: "grid" },
  moss: { from: "#0b140c", via: "#245c38", to: "#b6e36a", accent: "#f1ffd4", motif: "peaks" },
  gold: { from: "#161006", via: "#6a4a12", to: "#f0c14b", accent: "#fff4cc", motif: "slash" },
};

export function CoverArt({
  cover,
  title,
  className = "",
}: {
  cover: CoverId;
  title: string;
  className?: string;
}) {
  const palette = COVERS[cover];

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(145deg, ${palette.from} 0%, ${palette.via} 52%, ${palette.to} 100%)`,
      }}
      aria-hidden="true"
    >
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
        {palette.motif === "grid" ? (
          <>
            {Array.from({ length: 12 }, (_, index) => (
              <line
                key={`v-${index}`}
                x1={index * 70}
                y1="0"
                x2={index * 70}
                y2="500"
                stroke={palette.accent}
                strokeWidth="1"
              />
            ))}
            {Array.from({ length: 8 }, (_, index) => (
              <line
                key={`h-${index}`}
                x1="0"
                y1={index * 70}
                x2="800"
                y2={index * 70}
                stroke={palette.accent}
                strokeWidth="1"
              />
            ))}
          </>
        ) : null}
        {palette.motif === "rings" ? (
          <>
            <circle cx="560" cy="180" r="160" fill="none" stroke={palette.accent} strokeWidth="18" />
            <circle cx="560" cy="180" r="90" fill="none" stroke={palette.accent} strokeWidth="8" />
            <circle cx="180" cy="360" r="70" fill={palette.accent} opacity="0.25" />
          </>
        ) : null}
        {palette.motif === "slash" ? (
          <>
            <path d="M-40 420 L420 -40 L520 -40 L60 420 Z" fill={palette.accent} opacity="0.18" />
            <path d="M180 540 L640 80 L760 80 L300 540 Z" fill={palette.accent} opacity="0.12" />
          </>
        ) : null}
        {palette.motif === "peaks" ? (
          <>
            <path d="M0 360 L180 180 L300 300 L470 120 L800 360 L800 500 L0 500 Z" fill={palette.accent} opacity="0.2" />
            <path d="M0 420 L220 260 L390 380 L560 220 L800 420 L800 500 L0 500 Z" fill="#000" opacity="0.25" />
          </>
        ) : null}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <p className="absolute bottom-3 left-3 right-3 truncate text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
        {title}
      </p>
    </div>
  );
}
