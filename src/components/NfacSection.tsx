"use client";

import Image from "next/image";
import { NFAC_CONTENT } from "@/data/site";
import { LightBeams } from "./LightBeams";
import { Reveal } from "./Reveal";

export function NfacSection() {
  return (
    <section
      id="nfac"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#06122C]/72 via-[#050F24]/84 to-[#030812]/90 px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40"
    >
      <LightBeams variant="aurora" />
      <LightBeams variant="edges" className="opacity-60" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-icy/80">
              {NFAC_CONTENT.eyebrow}
            </p>
            <h2 className="font-sans text-[clamp(2.4rem,5.2vw,4.8rem)] font-light leading-[0.98] tracking-[-0.04em] text-ice">
              NFAC{" "}
              <span className="font-editorial text-[1.12em] font-normal italic text-icy">
                Incubator
              </span>
              <br />
              Alumni
            </h2>
            <p className="mt-6 max-w-[42ch] font-editorial text-[clamp(1.2rem,2.2vw,1.8rem)] italic leading-[1.35] text-ice/85">
              {NFAC_CONTENT.intro}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
            <p className="text-sm font-light leading-[1.85] text-muted sm:text-[15px]">
              {NFAC_CONTENT.description}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7" delay={0.06}>
            <figure className="group relative">
              <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#08152C] shadow-[0_34px_90px_-24px_rgba(0,6,22,0.82)] sm:aspect-[5/6] lg:aspect-[4/5]">
                <Image
                  src={NFAC_CONTENT.image}
                  alt={NFAC_CONTENT.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center brightness-[0.92] saturate-[0.84] transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.02]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#030A18]/55 via-transparent to-[#07142A]/10" />
                <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(ellipse 45% 35% at 70% 20%, rgba(145,223,255,0.14), transparent 70%)" }} />
              </div>
              <figcaption className="editorial-glass-subtle mt-0 flex items-center justify-between gap-4 border-t-0 px-5 py-4">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-icy/85">NFAC Incubator · Personal documentation</span>
                <span className="font-mono text-[9px] text-muted/75">FIG. 01</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-5 lg:pt-6">
            <Reveal delay={0.1}>
              <div className="editorial-glass p-6 sm:p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">Entrepreneurial journey</p>
                <p className="mt-4 text-[15px] font-light leading-[1.85] text-ice/88">
                  This experience became a practical step into startup thinking — learning to shape ideas, listen to feedback, and move from concept toward a real product.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 space-y-0 border-t border-white/[0.1]">
              {NFAC_CONTENT.blocks.map((block, i) => (
                <Reveal key={block.number} delay={0.12 + i * 0.04}>
                  <div className="grid grid-cols-[52px_1fr] gap-4 border-b border-white/[0.1] py-6">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-icy/75">{block.number}</span>
                    <div>
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ice">{block.title}</h3>
                      <p className="mt-2 text-sm font-light leading-[1.75] text-muted">{block.description}</p>
                    </div>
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
