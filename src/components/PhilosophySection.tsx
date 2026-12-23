"use client";

import { PHILOSOPHY_CONTENT } from "@/data/site";
import { LightBeams } from "./LightBeams";
import { Reveal } from "./Reveal";

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative z-10 flex min-h-[86svh] flex-col justify-center overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#081D46]/54 via-[#040B1B]/66 to-[#030812]/74 px-6 py-28 md:px-10 md:py-36 lg:px-14"
    >
      <LightBeams variant="center" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <Reveal>
          <p className="mb-10 font-mono text-[10px] uppercase tracking-[0.26em] text-muted lg:mb-14">
            05 — {PHILOSOPHY_CONTENT.eyebrow}
          </p>
        </Reveal>

        {/* Pure typographic statement — zero glowing orbs, zero gradient text */}
        <Reveal delay={0.1}>
          <blockquote className="max-w-6xl font-sans text-[clamp(2.2rem,6vw,5.8rem)] font-light leading-[1.04] tracking-[-0.035em] text-ice">
            &ldquo;I don&apos;t want to just be part of the future. I want to{" "}
            <span className="font-editorial text-[1.12em] font-normal italic text-icy">
              help build it.
            </span>
            &rdquo;
          </blockquote>
        </Reveal>

        {/* Quiet 3-column hairline index */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-white/[0.11] pt-12 sm:grid-cols-3 lg:mt-28 lg:gap-14">
          {PHILOSOPHY_CONTENT.principles.map((principle, idx) => (
            <Reveal key={principle.number} delay={0.16 + idx * 0.06}>
              <div>
                <span className="font-editorial text-2xl italic text-icy/75">
                  {principle.number}
                </span>
                <h3 className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-ice">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-[26ch] text-sm font-light leading-[1.7] text-muted">
                  {principle.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
