"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { JOURNEY_CONTENT, MILESTONES } from "@/data/site";
import { ConstellationOverlay } from "./ConstellationOverlay";
import { LightBeams } from "./LightBeams";
import { Reveal } from "./Reveal";

export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const active = MILESTONES[activeIndex];
  const progressPercent =
    MILESTONES.length > 1 ? (activeIndex / (MILESTONES.length - 1)) * 100 : 100;

  return (
    <section
      id="journey"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#071B42]/56 via-[#040D1F]/64 to-[#030812]/72 px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-44"
    >
      <LightBeams variant="section" />
      <ConstellationOverlay variant="journey" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                03 — {JOURNEY_CONTENT.eyebrow}
              </p>
              <h2 className="font-sans text-[clamp(2.5rem,5.2vw,4.8rem)] font-light leading-[1.0] tracking-[-0.035em] text-ice">
                Every idea has
                <br />a{" "}
                <span className="font-editorial text-[1.15em] font-normal italic text-icy">
                  beginning.
                </span>
              </h2>
            </div>
            <p className="max-w-[34ch] text-sm font-light leading-[1.7] text-muted lg:col-span-4 lg:col-start-9 lg:pb-2">
              {JOURNEY_CONTENT.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Restrained architectural timeline */}
        <Reveal delay={0.12} className="mt-20 md:mt-24">
          <div className="relative">
            {/* Horizontal hairline rail on desktop */}
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[58px] hidden h-px bg-white/[0.12] md:block"
            >
              <motion.div
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.65,
                  ease: [0.19, 1, 0.22, 1],
                }}
                className="h-full bg-icy/75"
              />
            </div>

            {/* Vertical hairline rail on mobile */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[7px] top-6 w-px bg-white/[0.12] md:hidden"
            />

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
              {MILESTONES.map((milestone, idx) => {
                const isActive = idx === activeIndex;
                const isReached = idx <= activeIndex;

                return (
                  <button
                    key={milestone.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className="group relative flex flex-row items-start gap-6 text-left focus:outline-none md:flex-col md:gap-0"
                  >
                    <span
                      className={`hidden font-editorial text-5xl italic leading-none transition-colors duration-300 md:mb-4 md:block lg:text-[56px] ${
                        isActive
                          ? "text-ice"
                          : "text-white/25 group-hover:text-white/60"
                      }`}
                    >
                      {milestone.year}
                    </span>

                    {/* Luminous star node */}
                    <div className="relative z-10 mt-1 flex h-5 w-5 shrink-0 items-center justify-center md:mt-0">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-icy/25 blur-[6px]"
                        />
                      )}
                      <span
                        className={`block rounded-full transition-all duration-300 ${
                          isActive
                            ? "h-2.5 w-2.5 bg-ice shadow-[0_0_16px_rgba(164,217,247,0.95),0_0_4px_rgba(255,255,255,0.9)]"
                            : isReached
                              ? "h-2 w-2 bg-icy/80 shadow-[0_0_10px_rgba(164,217,247,0.55)]"
                              : "h-2 w-2 border border-icy/45 bg-[#040A14] group-hover:border-icy"
                        }`}
                      />
                    </div>

                    <div className="md:mt-9">
                      <span
                        className={`block font-editorial text-4xl italic leading-none md:hidden ${
                          isActive ? "text-ice" : "text-white/40"
                        }`}
                      >
                        {milestone.year}
                      </span>

                      <h3
                        className={`mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 md:mt-0 ${
                          isActive
                            ? "text-icy"
                            : "text-ice/70 group-hover:text-ice"
                        }`}
                      >
                        {milestone.title}
                      </h3>

                      <p className="mt-3 max-w-[30ch] text-sm font-light leading-[1.7] text-muted">
                        {milestone.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Active milestone detail spread — selective translucent blue glass panel */}
        <div className="relative mt-20 md:mt-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -top-12 bottom-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 64% at 48% 40%, rgba(36, 114, 240, 0.28), transparent 72%)",
            }}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
              }
              transition={{ duration: 0.36, ease: [0.19, 1, 0.22, 1] }}
              className="editorial-glass relative grid grid-cols-1 items-start gap-10 overflow-hidden p-7 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 10%, rgba(145, 223, 255, 0.42) 50%, transparent 90%)",
                }}
              />
              <div className="lg:col-span-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {`Chapter 0${activeIndex + 1} — ${active.focusArea}`}
                </p>
                <h3 className="mt-4 font-sans text-3xl font-light leading-[1.12] tracking-[-0.03em] text-ice sm:text-4xl">
                  <span className="font-editorial text-[1.14em] italic text-icy">
                    {active.year}
                  </span>{" "}
                  — {active.title.charAt(0) + active.title.slice(1).toLowerCase()}
                </h3>
                <p className="mt-6 max-w-[48ch] text-[16px] font-light leading-[1.8] text-muted">
                  {active.detail}
                </p>
              </div>

              {active.image && (
                <figure className="lg:col-span-5 lg:col-start-8">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                    <Image
                      src={active.image}
                      alt={active.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover brightness-[0.88] saturate-[0.8]"
                    />
                  </div>
                </figure>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
