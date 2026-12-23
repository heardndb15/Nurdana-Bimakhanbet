"use client";

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Rich layered royal-blue to almost-black base atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 56% at 50% -12%, rgba(22, 66, 158, 0.48), rgba(8, 24, 58, 0.28) 44%, transparent 74%), radial-gradient(ellipse 75% 48% at 95% 98%, rgba(16, 52, 126, 0.26), transparent 68%)",
        }}
      />

      {/* Barely perceptible film grain for photographic depth */}
      <div className="grain-overlay absolute inset-0 opacity-[0.032] mix-blend-screen" />
    </div>
  );
}
