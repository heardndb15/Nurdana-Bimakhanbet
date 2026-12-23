"use client";

import Image from "next/image";
import { ABOUT_CONTENT } from "@/data/site";
import { ConstellationOverlay } from "./ConstellationOverlay";
import { LightBeams } from "./LightBeams";
import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#061431]/62 via-[#030916]/68 to-[#030812]/74 px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-44"
    >
      <LightBeams variant="section" />
      <ConstellationOverlay variant="about" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* Quiet top label */}
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
            01 — {ABOUT_CONTENT.eyebrow}
          </p>
        </Reveal>

        {/* Overlapping editorial spread */}
        <div className="mt-10 grid grid-cols-1 gap-14 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Portrait plate, unframed and restrained */}
          <Reveal className="lg:col-span-5" delay={0.08}>
            <figure className="relative max-w-[440px] lg:max-w-none">
              {/* Architectural vertical blue light behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 bottom-6 left-1/2 w-[118%] -translate-x-1/2"
                style={{
                  background:
                    "radial-gradient(ellipse 56% 52% at 50% 34%, rgba(36, 98, 214, 0.28), transparent 72%)",
                }}
              />
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-navy shadow-[0_32px_80px_-24px_rgba(0,4,14,0.8)]">
                <Image
                  src="/images/journey/journey-photo-2.jpg"
                  alt="Portrait photograph of Nurdana"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[center_18%] saturate-[0.82] contrast-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#040A14]/45 via-transparent to-transparent"
                />
              </div>
              <figcaption className="editorial-glass-subtle mt-0 flex items-center justify-between border-t-0 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                <span className="text-icy/85">{ABOUT_CONTENT.portrait.caption}</span>
                <span>{ABOUT_CONTENT.portrait.subcaption}</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right: Typography + bio + borderless Swiss index */}
          <div className="lg:col-span-7 lg:pl-6 xl:pl-12">
            <Reveal delay={0.12}>
              <h2 className="font-sans text-[clamp(2.5rem,5.4vw,5.25rem)] font-light leading-[1.0] tracking-[-0.035em] text-ice">
                More than just
                <br />
                a{" "}
                <span className="font-editorial text-[1.15em] font-normal italic text-icy">
                  title.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 max-w-[54ch] space-y-6 text-[16px] font-light leading-[1.78] text-muted sm:text-[17px]">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "text-[19px] font-normal leading-[1.58] text-ice sm:text-[22px]"
                        : ""
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Borderless editorial theme ledger — zero cards, pure hairline rhythm */}
            <div className="mt-16 border-t border-white/[0.11]">
              {ABOUT_CONTENT.themes.map((theme, idx) => (
                <Reveal key={theme.number} delay={0.24 + idx * 0.06}>
                  <div className="group grid grid-cols-12 items-baseline gap-4 border-b border-white/[0.09] py-6 transition-colors duration-300 hover:border-white/25 sm:py-7">
                    <span className="col-span-2 font-editorial text-2xl italic text-icy/80 sm:col-span-2 sm:text-3xl">
                      {theme.number}
                    </span>
                    <h3 className="col-span-10 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ice transition-colors group-hover:text-icy sm:col-span-4">
                      {theme.title}
                    </h3>
                    <p className="col-span-10 col-start-3 text-sm font-light leading-[1.68] text-muted sm:col-span-6 sm:col-start-auto">
                      {theme.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
