"use client";

import Image from "next/image";
import { BEYOND_CONTENT, type BeyondItem } from "@/data/site";
import { Reveal } from "./Reveal";

function EditorialFrame({ item, indexLabel }: { item: BeyondItem; indexLabel: string }) {
  return (
    <div className="editorial-glass flex h-full w-full flex-col justify-between p-6 transition-colors duration-500 hover:border-icy/35 sm:p-7">
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-muted">
        <span>{item.label}</span>
        <span>{indexLabel}</span>
      </div>

      <div className="my-auto py-8">
        <p className="font-editorial text-2xl italic leading-[1.2] text-white/35 sm:text-3xl">
          Archive slot
        </p>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/70">
          {item.placeholderNote}
        </p>
      </div>

      <p className="max-w-[30ch] text-xs font-light leading-[1.68] text-muted">
        {item.caption}
      </p>
    </div>
  );
}

export function BeyondSection() {
  const [desk, workshop, personal, travel, creative] = BEYOND_CONTENT.items;

  return (
    <section
      id="beyond"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#05122C] via-[#030916] to-[#030812] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-44"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* Offset editorial intro */}
        <div className="mb-16 grid grid-cols-1 gap-8 lg:mb-24 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
              04 — {BEYOND_CONTENT.eyebrow}
            </p>
            <h2 className="font-sans text-[clamp(2.5rem,5.2vw,4.8rem)] font-light leading-[1.0] tracking-[-0.035em] text-ice">
              There&apos;s more to
              <br />
              every{" "}
              <span className="font-editorial text-[1.14em] font-normal italic text-icy">
                story.
              </span>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="text-sm font-light leading-[1.78] text-muted">
              {BEYOND_CONTENT.description}
            </p>
          </Reveal>
        </div>

        {/* Contact-sheet asymmetrical gallery */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-7">
          {/* Tall left plate */}
          <Reveal className="md:col-span-5" delay={0.05}>
            <figure className="group">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-navy">
                {desk.image && (
                  <Image
                    src={desk.image}
                    alt={desk.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover brightness-[0.88] saturate-[0.82] transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-icy/85">
                    {desk.label}
                  </span>
                  <p className="mt-1 text-xs font-light leading-[1.6] text-muted">
                    {desk.caption}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[9px] text-muted/70">
                  01
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right staggered editorial column */}
          <div className="flex flex-col gap-10 md:col-span-6 md:col-start-7 md:mt-16">
            {/* Robotics workshop macro */}
            <Reveal delay={0.1}>
              <figure className="group">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy">
                  {workshop.image && (
                    <Image
                      src={workshop.image}
                      alt={workshop.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover brightness-[0.88] saturate-[0.82] transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-icy/85">
                      {workshop.label}
                    </span>
                    <p className="mt-1 text-xs font-light leading-[1.6] text-muted">
                      {workshop.caption}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[9px] text-muted/70">
                    02
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            {/* Twin calm archive slots */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Reveal delay={0.16}>
                <div className="h-[240px]">
                  <EditorialFrame item={personal} indexLabel="03" />
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="h-[240px]">
                  <EditorialFrame item={creative} indexLabel="04" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Lower offset wide archive strip */}
          <Reveal className="md:col-span-7 md:col-start-4 md:mt-8" delay={0.22}>
            <div className="flex flex-col justify-between gap-6 border-y border-white/[0.1] py-7 sm:flex-row sm:items-center">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-icy/85">
                  05 — {travel.label}
                </span>
                <p className="mt-2 max-w-md text-sm font-light leading-[1.7] text-muted">
                  {travel.caption}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/70">
                {travel.placeholderNote}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
