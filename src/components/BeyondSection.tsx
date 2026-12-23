"use client";

import Image from "next/image";
import { BEYOND_CONTENT, type BeyondItem } from "@/data/site";
import { LightBeams } from "./LightBeams";
import { Reveal } from "./Reveal";

function EditorialFrame({
  item,
  indexLabel,
}: {
  item: BeyondItem;
  indexLabel: string;
}) {
  return (
    <div className="editorial-glass flex h-full min-h-[250px] w-full flex-col justify-between gap-6 p-6 sm:p-7">
      <div className="relative z-10 flex items-start justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.22em] text-icy/80">
        <span className="leading-[1.45]">{item.label}</span>
        <span className="shrink-0 text-muted">{indexLabel}</span>
      </div>

      <div className="relative z-10 my-auto">
        <p className="font-editorial text-3xl italic leading-[1.15] text-ice/55">
          Archive slot
        </p>
        {item.placeholderNote && (
          <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-icy/65">
            {item.placeholderNote}
          </p>
        )}
      </div>

      <p className="relative z-10 text-[13px] font-light leading-[1.68] text-muted">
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
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#071C47]/62 via-[#040E24]/78 to-[#030812]/84 px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40"
    >
      {/* Large atmospheric blue washes behind translucent glass archive cards */}
      <LightBeams variant="aurora" />
      <LightBeams variant="edges" className="opacity-50" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* Section header */}
        <div className="mb-14 grid grid-cols-1 gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-icy/80">
              04 — {BEYOND_CONTENT.eyebrow}
            </p>
            <h2 className="font-sans text-[clamp(2.5rem,5.2vw,4.8rem)] font-light leading-[1.02] tracking-[-0.035em] text-ice">
              There&apos;s more to
              <br />
              every{" "}
              <span className="font-editorial text-[1.12em] font-normal italic text-icy">
                story.
              </span>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
            <p className="text-sm font-light leading-[1.78] text-muted">
              {BEYOND_CONTENT.description}
            </p>
          </Reveal>
        </div>

        {/* Clean, content-driven 12-column editorial grid — zero fixed heights, zero overlaps */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left column: Tall portrait plate (01) */}
          <Reveal className="flex flex-col lg:col-span-5" delay={0.04}>
            <figure className="group flex h-full flex-col">
              <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden bg-navy shadow-[0_28px_72px_-20px_rgba(0,6,22,0.78)] lg:aspect-auto lg:min-h-[460px]">
                {desk.image && (
                  <Image
                    src={desk.image}
                    alt={desk.caption}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover brightness-[0.9] saturate-[0.86] transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030A18]/55 via-transparent to-transparent"
                />
              </div>
              <figcaption className="editorial-glass-subtle mt-0 flex items-start justify-between gap-4 border-t-0 px-5 py-4">
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-icy/90">
                    {desk.label}
                  </span>
                  <p className="mt-1.5 text-xs font-light leading-[1.6] text-muted">
                    {desk.caption}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[9px] text-muted/80">
                  01
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right column: Wide workshop photo (02) + twin glass archive cards (03, 04) */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            <Reveal delay={0.08}>
              <figure className="group">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy shadow-[0_28px_72px_-20px_rgba(0,6,22,0.78)]">
                  {workshop.image && (
                    <Image
                      src={workshop.image}
                      alt={workshop.caption}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover brightness-[0.9] saturate-[0.86] transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030A18]/55 via-transparent to-transparent"
                  />
                </div>
                <figcaption className="editorial-glass-subtle mt-0 flex items-start justify-between gap-4 border-t-0 px-5 py-4">
                  <div className="min-w-0">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-icy/90">
                      {workshop.label}
                    </span>
                    <p className="mt-1.5 text-xs font-light leading-[1.6] text-muted">
                      {workshop.caption}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[9px] text-muted/80">
                    02
                  </span>
                </figcaption>
              </figure>
            </Reveal>

            {/* Twin glass archive cards — content-driven height, equal stretch, zero overflow */}
            <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2 sm:items-stretch">
              <Reveal className="h-full" delay={0.14}>
                <EditorialFrame item={personal} indexLabel="03" />
              </Reveal>
              <Reveal className="h-full" delay={0.18}>
                <EditorialFrame item={creative} indexLabel="04" />
              </Reveal>
            </div>
          </div>
        </div>

        {/* Full-width Travel & Inspiration translucent glass strip (05) — cleanly separated below the grid */}
        <Reveal className="mt-8 lg:mt-10" delay={0.22}>
          <div className="editorial-glass flex flex-col justify-between gap-5 px-6 py-7 sm:flex-row sm:items-center sm:px-8 sm:py-8">
            <div className="relative z-10 min-w-0 max-w-2xl">
              <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-icy/90">
                05 — {travel.label}
              </span>
              <p className="mt-2.5 text-sm font-light leading-[1.72] text-ice/85 sm:text-[15px]">
                {travel.caption}
              </p>
            </div>
            <span className="relative z-10 shrink-0 self-start border border-icy/25 bg-[#081A3B]/45 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-icy/85 sm:self-center">
              {travel.placeholderNote}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}