"use client";

interface LightBeamsProps {
  variant?: "hero" | "section" | "center" | "edges" | "aurora";
  className?: string;
}

/**
 * Large diffused architectural light sources and vertical beams.
 * Designed for genuine atmospheric depth behind glass surfaces and typography.
 */
export function LightBeams({ variant = "section", className = "" }: LightBeamsProps) {
  if (variant === "hero") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        {/* Subtle geometric dot matrix strictly around left and right edges (clean center) */}
        <div
          className="hero-dot-matrix absolute inset-y-0 left-0 w-[30vw] max-w-[420px] opacity-[0.42]"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 70% at 0% 55%, black 15%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 70% at 0% 55%, black 15%, transparent 78%)",
          }}
        />
        <div
          className="hero-dot-matrix absolute inset-y-0 right-0 w-[32vw] max-w-[440px] opacity-[0.42]"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 70% at 100% 55%, black 15%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 70% at 100% 55%, black 15%, transparent 78%)",
          }}
        />

        {/* Deep navy upper canopy */}
        <div
          className="absolute inset-x-0 top-0 h-[55%]"
          style={{
            background:
              "radial-gradient(ellipse 90% 60% at 50% -10%, rgba(16, 48, 122, 0.55), transparent 72%)",
          }}
        />

        {/* Large bright icy-blue / electric-blue atmospheric glow rising from the bottom */}
        <div
          className="absolute inset-x-0 bottom-[-12%] h-[68%]"
          style={{
            background:
              "radial-gradient(ellipse 85% 58% at 50% 100%, rgba(112, 204, 255, 0.42) 0%, rgba(36, 118, 245, 0.32) 32%, rgba(14, 46, 118, 0.16) 62%, transparent 82%)",
          }}
        />

        {/* Soft cyan horizon arc edge */}
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 4%, rgba(145, 223, 255, 0.42) 32%, rgba(210, 244, 255, 0.68) 50%, rgba(145, 223, 255, 0.42) 68%, transparent 96%)",
          }}
        />

        {/* Vertical architectural light columns framing sides */}
        <div
          className="absolute bottom-0 left-[6%] hidden h-[78%] w-[16vw] min-w-[140px] max-w-[260px] md:block"
          style={{
            background:
              "linear-gradient(0deg, rgba(84, 178, 255, 0.24) 0%, rgba(32, 96, 214, 0.1) 52%, transparent 100%)",
            maskImage: "linear-gradient(90deg, transparent, black 30%, black 70%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, black 30%, black 70%, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 right-[6%] h-[84%] w-[24vw] min-w-[180px] max-w-[360px]"
          style={{
            background:
              "linear-gradient(0deg, rgba(96, 192, 255, 0.28) 0%, rgba(32, 96, 218, 0.12) 55%, transparent 100%)",
            maskImage: "linear-gradient(90deg, transparent, black 28%, black 72%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, black 28%, black 72%, transparent)",
          }}
        />
        <div
          className="absolute bottom-0 left-[14%] hidden h-[64%] w-px md:block"
          style={{
            background:
              "linear-gradient(0deg, rgba(164, 224, 255, 0.42) 0%, rgba(56, 128, 240, 0.1) 62%, transparent 100%)",
          }}
        />
        <div
          className="absolute bottom-0 right-[18%] h-[70%] w-px"
          style={{
            background:
              "linear-gradient(0deg, rgba(164, 224, 255, 0.48) 0%, rgba(49, 124, 242, 0.1) 64%, transparent 100%)",
          }}
        />
      </div>
    );
  }

  if (variant === "aurora") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-x-0 top-0 h-[55%]"
          style={{
            background:
              "radial-gradient(ellipse 92% 72% at 22% 18%, rgba(32, 108, 238, 0.34), transparent 70%), radial-gradient(ellipse 84% 66% at 84% 48%, rgba(78, 178, 255, 0.26), transparent 68%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-[-10%] h-[58%]"
          style={{
            background:
              "radial-gradient(ellipse 82% 68% at 62% 85%, rgba(48, 134, 255, 0.28), rgba(14, 48, 122, 0.12) 56%, transparent 80%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 8%, rgba(164, 217, 247, 0.34) 50%, transparent 92%)",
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
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 50% 42%, rgba(44, 126, 245, 0.32), rgba(12, 36, 92, 0.18) 52%, transparent 80%)",
          }}
        />
        <div
          className="absolute left-1/2 top-0 h-full w-[48vw] max-w-[640px] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(180deg, rgba(64, 148, 255, 0.18) 0%, rgba(18, 56, 132, 0.08) 52%, transparent 100%)",
            maskImage: "linear-gradient(90deg, transparent, black 28%, black 72%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, black 28%, black 72%, transparent)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent 12%, rgba(164, 217, 247, 0.42) 50%, transparent 88%)",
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
              "linear-gradient(180deg, rgba(164, 217, 247, 0.32) 0%, rgba(44, 114, 232, 0.14) 50%, transparent 100%)",
          }}
        />
        <div
          className="absolute right-0 top-0 h-full w-px"
          style={{
            background:
              "linear-gradient(180deg, rgba(164, 217, 247, 0.32) 0%, rgba(44, 114, 232, 0.14) 50%, transparent 100%)",
          }}
        />
        <div
          className="absolute left-0 top-0 h-[66%] w-[20vw] max-w-[300px]"
          style={{
            background:
              "linear-gradient(90deg, rgba(36, 108, 226, 0.18), transparent)",
          }}
        />
        <div
          className="absolute right-0 top-0 h-[66%] w-[20vw] max-w-[300px]"
          style={{
            background:
              "linear-gradient(270deg, rgba(36, 108, 226, 0.18), transparent)",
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
        className="absolute inset-x-0 top-0 h-[52%]"
        style={{
          background:
            "radial-gradient(ellipse 90% 68% at 50% 0%, rgba(28, 86, 204, 0.36), rgba(9, 28, 72, 0.16) 52%, transparent 82%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, rgba(164, 217, 247, 0.28) 34%, rgba(210, 242, 255, 0.44) 50%, rgba(164, 217, 247, 0.28) 66%, transparent 95%)",
        }}
      />
    </div>
  );
}
