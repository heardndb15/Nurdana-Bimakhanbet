"use client";

interface ConstellationOverlayProps {
  variant: "hero" | "about" | "journey";
  className?: string;
}

/**
 * Selective, ultra-delicate SVG constellation patterns.
 * Extremely thin lines and quiet luminous star points — never busy sci-fi HUDs.
 */
export function ConstellationOverlay({
  variant,
  className = "",
}: ConstellationOverlayProps) {
  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        {/* Upper-right delicate constellation */}
        <svg
          viewBox="0 0 420 260"
          fill="none"
          className="absolute right-[4%] top-[10%] hidden w-[340px] opacity-75 md:block lg:w-[420px]"
        >
          <path
            d="M42 152 L118 98 L206 118 L272 52 L364 84 L322 168 L206 118"
            stroke="rgba(164, 217, 247, 0.18)"
            strokeWidth="0.7"
          />
          <path
            d="M118 98 L142 184"
            stroke="rgba(164, 217, 247, 0.13)"
            strokeWidth="0.6"
            strokeDasharray="2 4"
          />
          {[
            [42, 152, 1.8],
            [118, 98, 2.5],
            [206, 118, 2.0],
            [272, 52, 2.8],
            [364, 84, 1.9],
            [322, 168, 2.1],
            [142, 184, 1.6],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r * 3.4} fill="rgba(164, 217, 247, 0.12)" />
              <circle cx={cx} cy={cy} r={r} fill="rgba(240, 246, 255, 0.85)" />
            </g>
          ))}
        </svg>

        {/* Quiet lower-left minimalist triad */}
        <svg
          viewBox="0 0 220 140"
          fill="none"
          className="absolute bottom-[20%] left-[4%] hidden w-[180px] opacity-55 lg:block"
        >
          <path
            d="M28 96 L96 42 L176 74"
            stroke="rgba(164, 217, 247, 0.16)"
            strokeWidth="0.6"
          />
          {[
            [28, 96, 1.6],
            [96, 42, 2.2],
            [176, 74, 1.8],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r * 3.2} fill="rgba(164, 217, 247, 0.1)" />
              <circle cx={cx} cy={cy} r={r} fill="rgba(240, 246, 255, 0.78)" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === "about") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 260 320"
          fill="none"
          className="absolute right-[5%] top-[14%] hidden w-[220px] opacity-60 lg:block"
        >
          <path
            d="M44 48 L128 92 L98 188 L196 232 L218 148 L128 92"
            stroke="rgba(164, 217, 247, 0.14)"
            strokeWidth="0.65"
          />
          {[
            [44, 48, 1.7],
            [128, 92, 2.3],
            [98, 188, 1.8],
            [196, 232, 2.2],
            [218, 148, 1.5],
          ].map(([cx, cy, r], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r * 3} fill="rgba(164, 217, 247, 0.1)" />
              <circle cx={cx} cy={cy} r={r} fill="rgba(240, 246, 255, 0.75)" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 540 160"
        fill="none"
        className="absolute right-[4%] top-[8%] hidden w-[420px] opacity-55 lg:block"
      >
        <path
          d="M24 124 L132 76 L248 96 L364 38 L496 64"
          stroke="rgba(164, 217, 247, 0.16)"
          strokeWidth="0.6"
        />
        {[
          [24, 124, 1.5],
          [132, 76, 2.0],
          [248, 96, 1.8],
          [364, 38, 2.4],
          [496, 64, 1.7],
        ].map(([cx, cy, r], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r * 3.2} fill="rgba(164, 217, 247, 0.11)" />
            <circle cx={cx} cy={cy} r={r} fill="rgba(240, 246, 255, 0.8)" />
          </g>
        ))}
      </svg>
    </div>
  );
}
