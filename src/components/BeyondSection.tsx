"use client";

import Image from "next/image";
import { BEYOND_CONTENT, type BeyondItem } from "@/data/site";
import { LightBeams } from "./LightBeams";
import { Reveal } from "./Reveal";

function PhotoFrame({
  item,
  indexLabel,
  className = "",
  aspectClass = "aspect-[4/5]",
  priority = false,
}: {
  item: BeyondItem;
  indexLabel: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}) {
  return (
    <figure className={`group flex h-full flex-col ${className}`}>
      <div className={`relative w-full overflow-hidden border border-white/10 bg-[#08152C] shadow-[0_28px_72px_-20px_rgba(0,6,22,0.78)] ${aspectClass}`}>
        {item.image ? (
          <Image
            src={item.image}
            alt={item.caption}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover brightness-[0.9] saturate-[0.84] transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.025]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-[#10254D] via-[#091733] to-[#040A16]" />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030A18]/62 via-transparent to-[#07142A]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: "radial-gradient(ellipse 55% 45% at 50% 20%, rgba(145,223,255,0.12), transparent 70%)" }}
        />
      </div>
      <figcaption className="editorial-glass-subtle mt-0 flex items-start justify-between gap-4 border-t-0 px-5 py-4">
        <div className="min-w-0">
          <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-icy/90">
            {item.label}
          </span>
          <p className="mt-1.5 text-xs font-light leading-[1.6] text-muted">
            {item.caption}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[9px] text-muted/80">
          {indexLabel}
        </span>
      </figcaption>
    </figure>
  );
}

export function BeyondSection() {
  const [featured, wide, square, travel, accent] = BEYOND_CONTENT.items;

  return (
    <section
      id="beyond"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#071C47]/62 via-[#040E24]/78 to-[#030812]/84 px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40"
    >
      <LightBeams variant="aurora" />
      <LightBeams variant="edges" className="opacity-50" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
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

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          <Reveal className="flex flex-col lg:col-span-5" delay={0.04}>
            <PhotoFrame item={featured} indexLabel="01" aspectClass="aspect-[3/4] lg:aspect-auto lg:min-h-[560px] flex-1" priority />
          </Reveal>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <Reveal delay={0.08}>
              <PhotoFrame item={wide} indexLabel="02" aspectClass="aspect-[16/10]" />
            </Reveal>

            <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2 sm:items-stretch">
              <Reveal className="h-full" delay={0.14}>
                <PhotoFrame item={square} indexLabel="03" aspectClass="aspect-[4/5] sm:aspect-auto sm:min-h-[320px] sm:h-full" />
              </Reveal>
              <Reveal className="h-full" delay={0.18}>
                <PhotoFrame item={accent} indexLabel="04" aspectClass="aspect-[4/5] sm:aspect-auto sm:min-h-[320px] sm:h-full" />
              </Reveal>
            </div>
          </div>
        </div>

        <Reveal className="mt-8 lg:mt-10" delay={0.22}>
          <figure className="group grid grid-cols-1 overflow-hidden border border-white/10 bg-[#07142A]/30 lg:grid-cols-12">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#08152C] lg:col-span-7 lg:aspect-auto lg:min-h-[340px]">
              {travel.image && (
                <Image
                  src={travel.image}
                  alt={travel.caption}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover brightness-[0.88] saturate-[0.82] transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.02]"
                />
              )}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#07142A]/30" />
            </div>
            <figcaption className="editorial-glass-subtle relative flex flex-col justify-end border-t-0 px-6 py-7 sm:px-8 sm:py-8 lg:col-span-5 lg:border-l lg:border-white/[0.08]">
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-icy/80">05</span>
              <span className="mt-4 block font-mono text-[10px] uppercase tracking-[0.24em] text-icy/90">
                {travel.label}
              </span>
              <p className="mt-3 max-w-[34ch] text-sm font-light leading-[1.75] text-muted sm:text-[15px]">
                {travel.caption}
              </p>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
