"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { ProjectItem } from "@/data/site";
import { Reveal } from "./Reveal";

interface ProjectShowcaseProps {
  project: ProjectItem;
  index: number;
  onOpenDetail: (project: ProjectItem) => void;
}

/**
 * Shared understated cursor-following photographic plate.
 * Subtle icy/steel radial light clipped strictly inside the photograph — zero neon border boxes.
 */
function InteractivePlate({
  project,
  aspectClass,
  isHovered,
  onEnter,
  onLeave,
  onMove,
  onClick,
  sizes,
}: {
  project: ProjectItem;
  aspectClass: string;
  isHovered: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onMove: (e: MouseEvent<HTMLDivElement>) => void;
  onClick: () => void;
  sizes: string;
}) {
  const plateRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = plateRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    }
    onMove(e);
  };

  const plateStyle = {
    "--spotlight-color":
      project.id === "hearless"
        ? "rgba(156, 202, 230, 0.2)"
        : project.id === "ftc-robotics"
          ? "rgba(176, 198, 222, 0.16)"
          : project.id === "first-inclusion"
            ? "rgba(148, 210, 232, 0.17)"
            : "rgba(96, 148, 212, 0.2)",
  } as CSSProperties;

  return (
    <div
      ref={plateRef}
      data-cursor="project"
      style={plateStyle}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.title} case study`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseMove={handleMove}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group/plate relative w-full overflow-hidden border border-icy/15 bg-navy shadow-[0_30px_80px_-24px_rgba(0,6,24,0.85)] transition-[border-color,box-shadow] duration-500 ${
        isHovered
          ? "border-icy/40 shadow-[0_34px_92px_-20px_rgba(0,10,36,0.9),0_0_56px_-18px_rgba(68,156,255,0.34)]"
          : ""
      } ${aspectClass}`}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={sizes}
          className={`object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] ${
            isHovered
              ? "scale-[1.035] brightness-[1.02] saturate-[0.95]"
              : "scale-[1] brightness-[0.9] saturate-[0.8]"
          }`}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B2454] via-[#081634] to-[#030A16]">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(ellipse 55% 45% at 35% 30%, rgba(49,141,255,0.28), transparent 70%), radial-gradient(ellipse 35% 35% at 70% 65%, rgba(145,223,255,0.16), transparent 70%)",
            }}
          />
          <div aria-hidden="true" className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:72px_72px]" />
          <div className="absolute inset-0 flex items-end p-6 sm:p-8">
            <p className="max-w-[28ch] font-mono text-[9px] uppercase tracking-[0.22em] leading-[1.8] text-ice/55">
              {project.visualCaption}
            </p>
          </div>
        </div>
      )}

      {/* Restrained vignette for photographic richness */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A14]/45 via-transparent to-[#040A14]/15"
      />

      {/* Soft cursor-following spotlight clipped inside the photograph */}
      <div
        aria-hidden="true"
        className={`plate-spotlight pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

function ProjectDetailsReveal({
  project,
  isHovered,
  mobileExpanded,
  onToggleMobile,
  onOpenDetail,
}: {
  project: ProjectItem;
  isHovered: boolean;
  mobileExpanded: boolean;
  onToggleMobile: () => void;
  onOpenDetail: () => void;
}) {
  return (
    <>
      {/* Stable primary row: Role + VIEW PROJECT never jump away under the cursor */}
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.1] pt-4">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-icy/80">
            Role
          </p>
          <p className="mt-1 text-sm font-light text-ice">{project.role}</p>
        </div>

        <button
          type="button"
          onClick={onOpenDetail}
          className="editorial-link shrink-0 font-mono text-[10px] uppercase tracking-[0.22em] text-ice transition-colors hover:text-icy"
        >
          <span>{project.ctaLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Desktop understated hover reveal below stable CTA row */}
      <div
        className={`hidden overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] lg:block ${
          isHovered ? "mt-5 max-h-[260px] opacity-100" : "mt-0 max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-4 border-t border-white/[0.08] pt-4 text-sm">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-icy/80">
              Purpose
            </p>
            <p className="mt-1 font-light leading-[1.65] text-muted">
              {project.purpose}
            </p>
          </div>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-icy/80">
              Contributions
            </p>
            <ul className="mt-1.5 space-y-1 text-[13px] font-light leading-[1.55] text-muted">
              {project.contributions.slice(0, 2).map((item, i) => (
                <li key={i}>— {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile tap toggle */}
      <div className="mt-5 border-t border-white/[0.08] pt-4 lg:hidden">
        <button
          type="button"
          onClick={onToggleMobile}
          aria-expanded={mobileExpanded}
          className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-icy/90"
        >
          <span>{mobileExpanded ? "Hide Details" : "Role & Contributions"}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              mobileExpanded ? "rotate-180" : ""
            }`}
          />
        </button>

        {mobileExpanded && (
          <div className="mt-4 space-y-4 text-sm font-light">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-icy/80">
                Purpose
              </p>
              <p className="mt-1 leading-[1.68] text-muted">{project.purpose}</p>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-icy/80">
                Contributions
              </p>
              <ul className="mt-1.5 space-y-1.5 leading-[1.6] text-muted">
                {project.contributions.map((item, i) => (
                  <li key={i}>— {item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export function ProjectShowcase({
  project,
  onOpenDetail,
}: ProjectShowcaseProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const sharedPlateEvents = {
    isHovered,
    onEnter: () => setIsHovered(true),
    onLeave: () => setIsHovered(false),
    onMove: () => {},
    onClick: () => onOpenDetail(project),
  };

  const categoryLine = project.categories.join("  ·  ");

  /* COMPOSITION 01 — Full-width Lead Feature (HEARLESS) */
  if (project.id === "hearless") {
    return (
      <Reveal>
        <article
          id={`project-${project.id}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative"
        >
          {/* Masthead title cleanly spaced above lead plate */}
          <div className="relative z-10 mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h3 className="font-sans text-[clamp(3rem,9.2vw,8.6rem)] font-light leading-[0.88] tracking-[-0.045em] text-ice transition-opacity duration-500">
              {project.title}
            </h3>
            <div className="pb-1 text-left sm:text-right">
              <span className="block font-editorial text-2xl italic text-icy">
                No. {project.number}
              </span>
              <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {categoryLine}
              </span>
            </div>
          </div>

          <div className="relative">
            {/* Architectural vertical blue shafts behind lead showcase */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 bottom-8 left-[6%] w-[18vw] max-w-[240px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(44, 114, 232, 0.24), transparent 85%)",
                maskImage: "linear-gradient(90deg, transparent, black 25%, black 75%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent, black 25%, black 75%, transparent)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 right-[8%] h-[88%] w-px"
              style={{
                background:
                  "linear-gradient(180deg, rgba(145, 223, 255, 0.35), transparent 90%)",
              }}
            />
            <InteractivePlate
              project={project}
              aspectClass="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10]"
              sizes="100vw"
              {...sharedPlateEvents}
            />
          </div>

          {/* Editorial metadata ledger directly on ink background */}
          <div className="mt-7 grid grid-cols-1 gap-8 border-t border-white/[0.1] pt-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[17px] font-light leading-[1.7] text-ice/90 sm:text-[19px]">
                {project.description}
              </p>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80">
                {project.visualCaption}
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ProjectDetailsReveal
                project={project}
                isHovered={isHovered}
                mobileExpanded={mobileExpanded}
                onToggleMobile={() => setMobileExpanded((p) => !p)}
                onOpenDetail={() => onOpenDetail(project)}
              />
            </div>
          </div>
        </article>
      </Reveal>
    );
  }

  /* COMPOSITION 02 — Asymmetric Right-Weighted Spread (FTC ROBOTICS) */
  if (project.id === "ftc-robotics") {
    return (
      <Reveal>
        <article
          id={`project-${project.id}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="flex flex-col justify-between lg:col-span-4 lg:pt-8">
            <span className="font-editorial text-7xl italic leading-none text-white/[0.16] lg:text-[112px]">
              {project.number}
            </span>
            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              {categoryLine}
            </p>
            <h3 className="mt-4 font-sans text-[clamp(2.3rem,4.4vw,4.1rem)] font-light leading-[0.98] tracking-[-0.035em] text-ice">
              FTC{" "}
              <span className="font-editorial text-[1.12em] font-normal italic text-icy">
                Robotics
              </span>
            </h3>
            <p className="mt-5 max-w-[36ch] text-[15px] font-light leading-[1.75] text-muted">
              {project.description}
            </p>

            <ProjectDetailsReveal
              project={project}
              isHovered={isHovered}
              mobileExpanded={mobileExpanded}
              onToggleMobile={() => setMobileExpanded((p) => !p)}
              onOpenDetail={() => onOpenDetail(project)}
            />
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <InteractivePlate
              project={project}
              aspectClass="aspect-[4/3] lg:aspect-[5/4]"
              sizes="(max-width: 1024px) 100vw, 58vw"
              {...sharedPlateEvents}
            />
            <div className="mt-3 flex items-start justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80">
              <span>{project.visualCaption}</span>
              <span className="shrink-0">FIG. 02</span>
            </div>
          </div>
        </article>
      </Reveal>
    );
  }

  /* COMPOSITION 03 — Quiet Offset Gallery Plate (FIRST INCLUSION) */
  if (project.id === "first-inclusion") {
    return (
      <Reveal>
        <article
          id={`project-${project.id}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-8">
            <InteractivePlate
              project={project}
              aspectClass="aspect-[16/10]"
              sizes="(max-width: 1024px) 100vw, 66vw"
              {...sharedPlateEvents}
            />
            <div className="mt-3 flex items-start justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80">
              <span>{project.visualCaption}</span>
              <span className="shrink-0">FIG. 03</span>
            </div>
          </div>

          <div className="lg:col-span-4 lg:pb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-icy/85">
              {project.number} / {categoryLine}
            </p>
            <h3 className="mt-5 font-editorial text-[clamp(2.8rem,4.8vw,4.6rem)] font-normal italic leading-[0.94] tracking-[-0.01em] text-ice">
              First Inclusion
            </h3>
            <p className="mt-5 text-[15px] font-light leading-[1.75] text-muted">
              {project.description}
            </p>

            <ProjectDetailsReveal
              project={project}
              isHovered={isHovered}
              mobileExpanded={mobileExpanded}
              onToggleMobile={() => setMobileExpanded((p) => !p)}
              onOpenDetail={() => onOpenDetail(project)}
            />
          </div>
        </article>
      </Reveal>
    );
  }

  /* COMPOSITION 04 — Panoramic Monograph Closer (FIRST INSPIRES) */
  return (
    <Reveal>
      <article
        id={`project-${project.id}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 lg:col-start-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              {project.number} — {categoryLine}
            </p>
            <h3 className="mt-4 font-sans text-[clamp(2.6rem,6vw,5.6rem)] font-light leading-[0.92] tracking-[-0.04em] text-ice">
              FIRST{" "}
              <span className="font-editorial text-[1.12em] font-normal italic text-icy">
                Inspires
              </span>
            </h3>
          </div>
          <div className="lg:col-span-3 lg:pb-2 lg:text-right">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80">
              {project.visualCaption}
            </span>
          </div>
        </div>

        <div className="relative mt-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-14 left-1/2 h-[110%] w-[58%] -translate-x-1/2"
            style={{
              background:
                "radial-gradient(ellipse 60% 55% at 50% 25%, rgba(28, 86, 200, 0.32), transparent 72%)",
            }}
          />
          <InteractivePlate
            project={project}
            aspectClass="aspect-[16/9] lg:aspect-[22/9]"
            sizes="100vw"
            {...sharedPlateEvents}
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/[0.1] pt-6 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:col-start-2">
            <p className="text-[17px] font-light leading-[1.72] text-ice/90">
              {project.description}
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <ProjectDetailsReveal
              project={project}
              isHovered={isHovered}
              mobileExpanded={mobileExpanded}
              onToggleMobile={() => setMobileExpanded((p) => !p)}
              onOpenDetail={() => onOpenDetail(project)}
            />
          </div>
        </div>
      </article>
    </Reveal>
  );
}
