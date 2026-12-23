"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/site";
import { ConstellationOverlay } from "./ConstellationOverlay";
import { LightBeams } from "./LightBeams";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const enter = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.85,
            delay,
            ease: [0.19, 1, 0.22, 1] as const,
          },
        };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between bg-gradient-to-b from-[#040B1D]/50 via-[#071C47]/56 to-[#0D3885]/72 px-6 pb-10 pt-28 md:px-10 md:pt-36 lg:px-14"
    >
      <LightBeams variant="hero" />
      <ConstellationOverlay variant="hero" />

      {/* Main asymmetric editorial composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center py-6 md:py-10">
        {/* Discipline micro-label — bare typography, zero pill box */}
        <motion.p
          {...enter(0.08)}
          className="mb-8 font-mono text-[10px] uppercase tracking-[0.26em] text-icy/80 sm:mb-10 sm:text-[11px]"
        >
          {HERO_CONTENT.label}
        </motion.p>

        {/* Grid-breaking monumental display headline */}
        <motion.h1
          {...enter(0.16)}
          style={prefersReducedMotion ? undefined : { y: titleY }}
          className="relative z-20 font-sans text-[clamp(3.1rem,9.2vw,8.6rem)] font-light leading-[0.94] tracking-[-0.04em] text-ice"
        >
          <span className="block">
            Building{" "}
            <span className="font-editorial text-[1.12em] font-normal italic tracking-[-0.01em] text-icy">
              ideas
            </span>
          </span>
          <span className="mt-1 block lg:pl-[5vw]">into impact.</span>
        </motion.h1>

        {/* Lower editorial split: intro copy on left, tactile studio photograph on right */}
        <div className="mt-12 grid grid-cols-1 items-end gap-12 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column: manifesto + refined actions */}
          <motion.div
            {...enter(0.28)}
            className="flex flex-col items-start lg:col-span-6 lg:pb-6"
          >
            <p className="max-w-[38ch] text-base font-light leading-[1.72] text-muted sm:text-lg">
              {HERO_CONTENT.supporting}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-5">
              <a
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex items-center gap-3 bg-ice px-6 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#040A14] transition-colors duration-300 hover:bg-icy"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={HERO_CONTENT.secondaryCta.href}
                className="editorial-link font-mono text-[10px] uppercase tracking-[0.22em] text-ice/85 transition-colors hover:text-icy"
              >
                {HERO_CONTENT.secondaryCta.label}
              </a>
            </div>
          </motion.div>

          {/* Right column: clean offset editorial photograph — no negative overlap with headline */}
          <motion.figure
            {...enter(0.36)}
            style={prefersReducedMotion ? undefined : { y: imageY }}
            className="relative lg:col-span-5 lg:col-start-8 lg:mt-2"
          >
            <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden bg-navy shadow-[0_32px_90px_-20px_rgba(0,6,24,0.82)] lg:ml-auto lg:aspect-[5/4] lg:max-w-none">
              <Image
                src="/images/beyond-desk.jpg"
                alt="Grid sketchbook, calipers, and microcontroller on a dark studio desk"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover brightness-[0.92] contrast-[1.06] saturate-[0.86]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#040A14]/50 via-transparent to-[#040A14]/15"
              />
            </div>
            <figcaption className="editorial-glass mt-0 flex items-center justify-between border-t-0 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.2em] text-ice/90">
              <span>STUDIO DESK · KAZAKHSTAN</span>
              <span className="text-icy">FIG. 00</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Minimalist bottom editorial colophon & scroll cue */}
      <motion.div
        {...enter(0.46)}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] items-center justify-between border-t border-white/[0.08] pt-5"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/80">
          Nurdana Bimakhanbet
        </span>

        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ice"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
      </motion.div>
    </section>
  );
}
