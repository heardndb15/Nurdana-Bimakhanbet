"use client";

interface LightBeamsProps {
  variant?: "hero" | "section" | "center" | "edges";
  className?: string;
}

/**
 * Architectural vertical light shafts inspired by gallery atrium lighting.
 * Pure layered CSS gradients — zero particles, zero harsh neon blur spam.
 */
export function LightBeams({ variant = "section", className = "" }: LightBeamsProps) {
  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        {/* Deep royal-blue ceiling wash descending into almost-black */}
        <div
          className="absolute inset-x-0 top-0 h-[78%]"
          style={{
            background:
              "radial-gradient(ellipse 95% 58% at 50% -6%, rgba(28, 78, 184, 0.48), rgba(11, 30, 68, 0.34) 44%, rgba(3, 8, 18, 0) 78%)",
          }}
        />

        {/* Subtle cyan upper rim illumination */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 8%, rgba(145, 223, 255, 0.32) 38%, rgba(76, 152, 255, 0.48) 50%, rgba(145, 223, 255, 0.32) 62%, transparent 92%)",
          }}
        />

        {/* Architectural vertical light columns framing composition */}
        <div
          className="absolute left-[11%] top-0 hidden h-[72%] w-[16vw] min-w-[140px] max-w-[260px] md:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(42, 108, 226, 0.22) 0%, rgba(22, 62, 140, 0.1) 48%, transparent 100%)",
            maskImage: "linear-gradient(90deg, transparent, black 22%, black 78%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, black 22%, black 78%, transparent)",
          }}
        />
        <div
          className="absolute left-[18.8%] top-0 hidden h-[64%] w-px md:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(164, 220, 255, 0.38) 0%, rgba(56, 128, 240, 0.14) 52%, transparent 100%)",
          }}
        />

        <div
          className="absolute right-[9%] top-0 h-[84%] w-[26vw] min-w-[180px] max-w-[380px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(36, 98, 218, 0.26) 0%, rgba(18, 56, 130, 0.12) 55%, transparent 100%)",
            maskImage: "linear-gradient(90deg, transparent, black 25%, black 75%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, black 25%, black 75%, transparent)",
          }}
        />
        <div
          className="absolute right-[21%] top-0 h-[68%] w-px"
          style={{
            background:
              "linear-gradient(180deg, rgba(145, 223, 255, 0.42) 0%, rgba(49, 124, 242, 0.12) 58%, transparent 100%)",
          }}
        />
      </div>
    );
  }

  if (variant === "center") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-x-0 top-0 h-[72%]"
          style={{
            background:
              "radial-gradient(ellipse 72% 62% at 50% 0%, rgba(28, 76, 178, 0.36), rgba(9, 25, 58, 0.2) 50%, transparent 80%)",
          }}
        />
        <div
          className="absolute left-1/2 top-0 h-[86%] w-[44vw] max-w-[560px] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, rgba(46, 118, 232, 0.16) 0%, rgba(16, 48, 116, 0.06) 58%, transparent 100%)",
            maskImage: "linear-gradient(90deg, transparent, black 30%, black 70%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, black 30%, black 70%, transparent)",
          }}
        />
        <div
          className="absolute left-[26%] top-0 hidden h-[58%] w-px md:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(145, 223, 255, 0.22) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute right-[26%] top-0 hidden h-[58%] w-px md:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(145, 223, 255, 0.22) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 15%, rgba(145, 223, 255, 0.34) 50%, transparent 85%)",
          }}
        />
      </div>
    );
  }

  if (variant === "edges") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="absolute left-0 top-0 h-full w-px"
          style={{
            background:
              "linear-gradient(180deg, rgba(145, 223, 255, 0.28) 0%, rgba(44, 106, 210, 0.14) 50%, transparent 100%)",
          }}
        />
        <div
          className="absolute right-0 top-0 h-full w-px"
          style={{
            background:
              "linear-gradient(180deg, rgba(145, 223, 255, 0.28) 0%, rgba(44, 106, 210, 0.14) 50%, transparent 100%)",
          }}
        />
        <div
          className="absolute left-0 top-0 h-[62%] w-[18vw] max-w-[260px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(30, 88, 198, 0.14), transparent)",
          }}
        />
        <div
          className="absolute right-0 top-0 h-[62%] w-[18vw] max-w-[260px]"
          style={{
            background:
              "linear-gradient(270deg, rgba(30, 88, 198, 0.14), transparent)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-x-0 top-0 h-[46%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(16, 46, 108, 0.34) 0%, rgba(7, 20, 48, 0.18) 48%, rgba(3, 8, 18, 0) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, rgba(145, 223, 255, 0.24) 35%, rgba(145, 223, 255, 0.36) 50%, rgba(145, 223, 255, 0.24) 65%, transparent 95%)",
        }}
      />
    </div>
  );
}
