"use client";

import { StarfieldCanvas } from "./StarfieldCanvas";

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020611]"
    >
      {/* Photographic cosmic blue nebula clouds */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 95% 58% at 18% 8%, rgba(22, 68, 162, 0.44), rgba(8, 24, 62, 0.22) 45%, transparent 74%), radial-gradient(ellipse 82% 52% at 86% 24%, rgba(36, 114, 214, 0.26), transparent 68%), radial-gradient(ellipse 75% 48% at 72% 96%, rgba(18, 62, 148, 0.28), transparent 70%)",
        }}
      />

      {/* Lightweight layered animated starfield + rare shooting stars */}
      <StarfieldCanvas />

      {/* Subtle film grain for depth */}
      <div className="grain-overlay absolute inset-0 opacity-[0.03] mix-blend-screen" />
    </div>
  );
}
