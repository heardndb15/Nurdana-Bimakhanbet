"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { JOURNEY_CONTENT, MILESTONES } from "@/data/site";
import { Reveal } from "./Reveal";

type Point = { x: number; y: number };

type StarNode = {
  id: string;
  year: string;
  title: string;
  description: string;
  detail: string;
  focusArea: string;
  image?: string;
  relatedProjects?: string[];
  point: Point;
  isFuture?: boolean;
  featured?: boolean;
};

const STAR_POINTS: Point[] = [
  { x: 170, y: 365 },
  { x: 390, y: 225 },
  { x: 620, y: 340 },
  { x: 820, y: 210 },
  { x: 1035, y: 145 },
];

const ORIGIN_PATH = "M 40 435 C 92 412, 128 390, 170 365";
const SEGMENT_PATHS = [
  "M 170 365 C 245 332, 315 262, 390 225",
  "M 390 225 C 468 245, 545 322, 620 340",
  "M 620 340 C 690 305, 750 245, 820 210",
  "M 820 210 C 895 190, 960 162, 1035 145",
];

const AMBIENT_STARS: Array<{
  x: number;
  y: number;
  r: number;
  o: number;
  twinkle?: number;
  bright?: boolean;
}> = [
  { x: 70, y: 120, r: 1.2, o: 0.35, twinkle: 3.8 },
  { x: 140, y: 80, r: 0.9, o: 0.25, twinkle: 4.6 },
  { x: 260, y: 140, r: 1.6, o: 0.45, twinkle: 5.2, bright: true },
  { x: 330, y: 430, r: 1.0, o: 0.28, twinkle: 4.1 },
  { x: 520, y: 90, r: 1.1, o: 0.3, twinkle: 6.2 },
  { x: 560, y: 470, r: 1.4, o: 0.32, twinkle: 5.4 },
  { x: 640, y: 150, r: 0.9, o: 0.24, twinkle: 4.8 },
  { x: 820, y: 460, r: 1.3, o: 0.34, twinkle: 5.8 },
  { x: 860, y: 90, r: 1.7, o: 0.42, twinkle: 4.9, bright: true },
  { x: 1080, y: 320, r: 1.1, o: 0.3, twinkle: 5.1 },
  { x: 1120, y: 110, r: 0.9, o: 0.26, twinkle: 6.5 },
  { x: 1040, y: 470, r: 1.2, o: 0.28, twinkle: 4.4 },
  { x: 470, y: 300, r: 0.8, o: 0.2, twinkle: 5.6 },
  { x: 760, y: 240, r: 0.8, o: 0.22, twinkle: 4.2 },
  { x: 300, y: 280, r: 1.0, o: 0.22, twinkle: 6.8 },
  { x: 930, y: 390, r: 1.5, o: 0.36, twinkle: 5.0, bright: true },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function useSegmentProgress(
  progress: MotionValue<number>,
  start: number,
  end: number,
) {
  return useTransform(progress, (v) => clamp01((v - start) / (end - start)));
}

function StarGlyph({
  active,
  hovered,
  future,
  featured,
  reduced,
}: {
  active: boolean;
  hovered: boolean;
  future: boolean;
  featured: boolean;
  reduced: boolean;
}) {
  const scale = hovered ? 1.4 : active ? 1.18 : featured ? 1.08 : 1;
  const coreR = future ? 3.2 : featured ? 3.1 : 2.6;
  const glowR = future ? 16 : featured ? 18 : 12;
  const accent = featured ? "rgba(145, 223, 255," : "rgba(164, 217, 247,";
  return (
    <motion.g
      animate={{ scale }}
      transition={{ duration: reduced ? 0 : 0.28, ease: [0.19, 1, 0.22, 1] }}
      style={{ originX: "50%", originY: "50%" }}
    >
      <circle
        r={glowR}
        fill={future ? "rgba(164, 217, 247, 0.22)" : featured ? "rgba(145, 223, 255, 0.24)" : "rgba(164, 217, 247, 0.16)"}
        style={{ filter: featured ? "blur(3px)" : "blur(2px)" }}
      />
      <circle
        r={glowR + (hovered ? 8 : 4)}
        fill="none"
        stroke={hovered || active ? `${accent} 0.72)` : featured ? `${accent} 0.34)` : `${accent} 0.18)`}
        strokeWidth={featured ? "0.9" : "0.8"}
      />
      {/* soft cross sparkle */}
      <g opacity={hovered || active || future || featured ? 0.98 : 0.55}>
        <line
          x1={featured ? -9 : -7} y1={0} x2={featured ? 9 : 7} y2={0}
          stroke={featured ? "rgba(220, 246, 255, 0.9)" : "rgba(220, 242, 255, 0.7)"}
          strokeWidth={featured ? "0.75" : "0.6"}
          strokeLinecap="round"
        />
        <line
          x1={0} y1={featured ? -9 : -7} x2={0} y2={featured ? 9 : 7}
          stroke={featured ? "rgba(220, 246, 255, 0.9)" : "rgba(220, 242, 255, 0.7)"}
          strokeWidth={featured ? "0.75" : "0.6"}
          strokeLinecap="round"
        />
      </g>
      {featured && (
        <circle
          r={6.4}
          fill="none"
          stroke="rgba(145, 223, 255, 0.45)"
          strokeWidth="0.7"
        />
      )}
      <circle
        r={coreR}
        fill={hovered || active || future || featured ? "#F7FCFF" : "#D8ECF8"}
        style={{
          filter: `drop-shadow(0 0 ${hovered ? 12 : future ? 9 : featured ? 11 : 6}px rgba(145, 223, 255, ${
            hovered ? 1 : future ? 0.9 : featured ? 0.95 : 0.7
          }))`,
        }}
      />
      {future && (
        <circle
          r={5.5}
          fill="none"
          stroke="rgba(164, 217, 247, 0.55)"
          strokeWidth="0.7"
          strokeDasharray="1.5 2.5"
        >
          {!reduced && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 0 0"
              to="360 0 0"
              dur="18s"
              repeatCount="indefinite"
            />
          )}
        </circle>
      )}
    </motion.g>
  );
}

function StarNodeGroup({
  node,
  index,
  progress,
  isHovered,
  isSelected,
  reduced,
  onHover,
  onSelect,
}: {
  node: StarNode;
  index: number;
  progress: MotionValue<number>;
  isHovered: boolean;
  isSelected: boolean;
  reduced: boolean;
  onHover: (i: number | null) => void;
  onSelect: (i: number) => void;
}) {
  const labelOpacity = useTransform(progress, [0, 0.7, 1], [0, 0, 0.85]);
  const scale = useTransform(progress, [0, 1], [0.6, 1]);
  const revealOpacity = useTransform(progress, [0, 1], [0, 1]);
  const isFuture = !!node.isFuture;
  const isFeatured = !!node.featured;

  return (
    <motion.g
      style={{
        opacity: reduced ? 1 : revealOpacity,
        scale: reduced ? 1 : scale,
        transformOrigin: `${node.point.x}px ${node.point.y}px`,
      }}
    >
      <g
        transform={`translate(${node.point.x}, ${node.point.y})`}
        className="cursor-pointer outline-none"
        onMouseEnter={() => onHover(index)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(index)}
        onBlur={() => onHover(null)}
        onClick={() => onSelect(index)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(index);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Open milestone ${node.year}: ${node.title}`}
        aria-pressed={isSelected}
        style={{ outline: "none" }}
      >
        <circle r="28" fill="transparent" />
        <StarGlyph
          active={isSelected}
          hovered={isHovered}
          future={isFuture}
          featured={isFeatured}
          reduced={reduced}
        />
      </g>

      <motion.g style={{ opacity: reduced ? 1 : isHovered || isSelected ? 1 : labelOpacity }}>
        <text
          x={node.point.x}
          y={node.point.y - (index === 4 ? 30 : 26)}
          textAnchor={index === 0 ? "start" : index === 4 ? "end" : "middle"}
          dx={index === 0 ? -10 : index === 4 ? 10 : 0}
          fill={isFeatured ? "rgba(185, 236, 255, 0.98)" : "rgba(164, 217, 247, 0.95)"}
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-plex-mono), ui-monospace, monospace",
            letterSpacing: "0.22em",
          }}
        >
          {node.year}
        </text>
        <text
          x={node.point.x}
          y={node.point.y - (index === 4 ? 14 : 10)}
          textAnchor={index === 0 ? "start" : index === 4 ? "end" : "middle"}
          dx={index === 0 ? -10 : index === 4 ? 10 : 0}
          fill="rgba(234, 244, 255, 0.9)"
          style={{
            fontSize: index === 4 ? "9.5px" : "10px",
            fontFamily: "var(--font-manrope), ui-sans-serif, sans-serif",
            letterSpacing: "0.12em",
            fontWeight: 300,
          }}
        >
          {node.title.length > 26 ? node.title.slice(0, 26) + "…" : node.title}
        </text>
      </motion.g>

      {isHovered && (
        <g transform={`translate(${Math.min(node.point.x + (index > 1 ? -210 : 18), 940)}, ${node.point.y + 24})`}>
          <foreignObject x="0" y="0" width="240" height="72" style={{ overflow: "visible" }}>
            <div className="pointer-events-none inline-flex max-w-[240px] flex-col rounded-sm border border-white/10 bg-[#07142B]/85 px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-icy">
                {node.year}
              </span>
              <span className="mt-1 text-[11px] font-light leading-[1.45] text-ice/85">
                {node.description}
              </span>
            </div>
          </foreignObject>
        </g>
      )}
    </motion.g>
  );
}

export function JourneySection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const nodes: StarNode[] = useMemo(
    () =>
      MILESTONES.map((m, i) => ({
        ...m,
        point: STAR_POINTS[i] ?? STAR_POINTS[STAR_POINTS.length - 1],
        isFuture: m.id === "next",
        featured: m.id === "nfak-incubator",
      })),
    [],
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.45"],
  });

  // Stage mapping
  const originDraw = useSegmentProgress(scrollYProgress, 0.0, 0.16);
  const starProgresses = [
    useSegmentProgress(scrollYProgress, 0.08, 0.22),
    useSegmentProgress(scrollYProgress, 0.22, 0.36),
    useSegmentProgress(scrollYProgress, 0.36, 0.5),
    useSegmentProgress(scrollYProgress, 0.5, 0.66),
    useSegmentProgress(scrollYProgress, 0.74, 0.9),
  ];
  const lineProgresses = [
    useSegmentProgress(scrollYProgress, 0.16, 0.32),
    useSegmentProgress(scrollYProgress, 0.32, 0.48),
    useSegmentProgress(scrollYProgress, 0.48, 0.64),
    useSegmentProgress(scrollYProgress, 0.66, 0.84),
  ];
  const lineDashOffsets = [
    useTransform(lineProgresses[0], (v) => 1 - v),
    useTransform(lineProgresses[1], (v) => 1 - v),
    useTransform(lineProgresses[2], (v) => 1 - v),
  ];
  const originDashOffset = useTransform(originDraw, (v) => 1 - v);
  const constellationGlow = useSegmentProgress(scrollYProgress, 0.55, 0.85);
  const nebulaBOpacity = useTransform(constellationGlow, [0, 1], [0.1, 0.75]);
  const finalMessageProgress = useSegmentProgress(scrollYProgress, 0.78, 0.95);

  const selected = nodes[selectedIndex] ?? nodes[0];

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
  };

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-[#030A18] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-44"
    >
      {/* Starfield / nebula background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 40%, rgba(18, 58, 130, 0.28), transparent 70%), radial-gradient(ellipse 40% 35% at 20% 65%, rgba(20, 80, 160, 0.16), transparent 70%), radial-gradient(ellipse 35% 30% at 78% 30%, rgba(120, 190, 255, 0.1), transparent 70%), linear-gradient(180deg, #030A18 0%, #040D1F 45%, #020814 100%)",
          }}
        />
        {/* subtle nebula haze */}
        <div
          className="absolute left-[10%] top-[18%] h-[38%] w-[34%] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(70, 140, 220, 0.16), transparent 70%)" }}
        />
        <div
          className="absolute right-[12%] top-[30%] h-[28%] w-[28%] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(145, 223, 255, 0.1), transparent 72%)" }}
        />
        <div className="grain-overlay absolute inset-0 opacity-[0.035]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1480px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                03 — {JOURNEY_CONTENT.eyebrow}
              </p>
              <h2 className="font-sans text-[clamp(2.6rem,5.6vw,5rem)] font-light leading-[0.98] tracking-[-0.04em] text-ice">
                Every star has
                <br />
                <span className="font-editorial text-[1.12em] font-normal italic text-icy">
                  a story.
                </span>
              </h2>
            </div>
            <p className="max-w-[36ch] text-sm font-light leading-[1.75] text-muted lg:col-span-4 lg:pb-2">
              {JOURNEY_CONTENT.subtitle}
            </p>
          </div>
        </Reveal>
        {/* Constellation map */}
        <Reveal delay={0.12} className="mt-16 md:mt-20">
          <div className="relative mx-auto w-full">
            <div
              className="relative w-full overflow-visible"
              style={{ aspectRatio: "1200 / 560" }}
            >
              <svg
                viewBox="0 0 1200 560"
                className="absolute inset-0 h-full w-full overflow-visible"
                role="img"
                aria-label="A constellation timeline showing four milestones in Nurdana's journey."
              >
                <defs>
                  <filter id="journey-star-glow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="journey-line-glow" x="-10%" y="-40%" width="120%" height="180%">
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <radialGradient id="journey-nebula-a" cx="35%" cy="45%" r="50%">
                    <stop offset="0%" stopColor="rgba(70, 140, 235, 0.22)" />
                    <stop offset="100%" stopColor="rgba(70, 140, 235, 0)" />
                  </radialGradient>
                  <radialGradient id="journey-nebula-b" cx="70%" cy="35%" r="45%">
                    <stop offset="0%" stopColor="rgba(145, 223, 255, 0.14)" />
                    <stop offset="100%" stopColor="rgba(145, 223, 255, 0)" />
                  </radialGradient>
                </defs>

                {/* soft nebula clouds behind constellation */}
                <motion.ellipse
                  cx="520" cy="290" rx="340" ry="170"
                  fill="url(#journey-nebula-a)"
                  style={{ opacity: prefersReducedMotion ? 0.7 : constellationGlow }}
                />
                <motion.ellipse
                  cx="820" cy="250" rx="260" ry="150"
                  fill="url(#journey-nebula-b)"
                  style={{ opacity: prefersReducedMotion ? 0.6 : nebulaBOpacity }}
                />

                {/* ambient distant stars */}
                <g aria-hidden="true">
                  {AMBIENT_STARS.map((s, i) => (
                    <g key={`ambient-${i}`}>
                      {s.bright && (
                        <circle
                          cx={s.x}
                          cy={s.y}
                          r={s.r * 3.2}
                          fill="rgba(164, 217, 247, 0.12)"
                        />
                      )}
                      <circle
                        cx={s.x}
                        cy={s.y}
                        r={s.r}
                        fill="rgba(235, 245, 255, 0.9)"
                        opacity={s.o}
                      >
                        {!prefersReducedMotion && s.twinkle && (
                          <animate
                            attributeName="opacity"
                            values={`${s.o};${Math.min(1, s.o + 0.35)};${s.o}`}
                            dur={`${s.twinkle}s`}
                            begin={`${(i % 7) * 0.6}s`}
                            repeatCount="indefinite"
                          />
                        )}
                      </circle>
                    </g>
                  ))}
                </g>

                {/* origin line: the journey begins as a thin line */}
                <motion.path
                  d={ORIGIN_PATH}
                  fill="none"
                  stroke="rgba(164, 217, 247, 0.7)"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  style={{ strokeDashoffset: prefersReducedMotion ? 0 : originDashOffset, opacity: prefersReducedMotion ? 1 : originDraw }}
                />
                <motion.path
                  d={ORIGIN_PATH}
                  fill="none"
                  stroke="rgba(164, 217, 247, 0.35)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  filter="url(#journey-line-glow)"
                  style={{ strokeDashoffset: prefersReducedMotion ? 0 : originDashOffset, opacity: prefersReducedMotion ? 0.8 : originDraw }}
                />

                {/* constellation connection lines */}
                {SEGMENT_PATHS.map((d, i) => {
                  const active = hoveredIndex === i || hoveredIndex === i + 1 || selectedIndex === i || selectedIndex === i + 1;
                  return (
                    <g key={`seg-${i}`}>
                      <motion.path
                        d={d}
                        fill="none"
                        stroke={active ? "rgba(164, 217, 247, 0.9)" : "rgba(164, 217, 247, 0.58)"}
                        strokeWidth={active ? 1.4 : 1}
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray="1"
                        style={{
                          strokeDashoffset: prefersReducedMotion ? 0 : lineDashOffsets[i],
                          opacity: prefersReducedMotion ? 1 : lineProgresses[i],
                        }}
                      />
                      <motion.path
                        d={d}
                        fill="none"
                        stroke="rgba(145, 223, 255, 0.35)"
                        strokeWidth={active ? 5 : 3.5}
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray="1"
                        filter="url(#journey-line-glow)"
                        style={{
                          strokeDashoffset: prefersReducedMotion ? 0 : lineDashOffsets[i],
                          opacity: prefersReducedMotion ? 0.9 : lineProgresses[i],
                        }}
                      />
                    </g>
                  );
                })}

                {/* stars + labels */}
                {nodes.map((node, index) => (
                  <StarNodeGroup
                    key={node.id}
                    node={node}
                    index={index}
                    progress={starProgresses[index]}
                    isHovered={hoveredIndex === index}
                    isSelected={selectedIndex === index}
                    reduced={prefersReducedMotion}
                    onHover={setHoveredIndex}
                    onSelect={handleSelect}
                  />
                ))}
              </svg>

              {/* mobile tap hint / accessible list fallback labels positioned below */}
            </div>

            {/* Mobile-friendly milestone list (mirrors stars for touch & readability) */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
              {nodes.map((node, index) => {
                const isSelected = selectedIndex === index;
                return (
                  <button
                    key={`mobile-${node.id}`}
                    type="button"
                    onClick={() => handleSelect(index)}
                    className={`flex items-start gap-3 border px-4 py-3 text-left transition-colors duration-300 ${
                      isSelected
                        ? "border-icy/40 bg-white/[0.05]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20"
                    }`}
                    aria-pressed={isSelected}
                  >
                    <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-icy shadow-[0_0_10px_rgba(164,217,247,0.8)]" />
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-icy">
                        {node.year}
                      </span>
                      <span className="mt-1 block text-[12px] font-light tracking-[0.04em] text-ice/90">
                        {node.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
        {/* Editorial detail panel */}
        <div className="relative mt-14 md:mt-16">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-10 bottom-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 70% at 35% 35%, rgba(36, 114, 240, 0.2), transparent 72%)",
              opacity: prefersReducedMotion ? 0.7 : undefined,
            }}
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="editorial-glass relative grid grid-cols-1 items-start gap-10 overflow-hidden p-7 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 8%, rgba(145, 223, 255, 0.45) 50%, transparent 92%)",
                }}
              />
              <div className={selected.image ? "lg:col-span-6" : "lg:col-span-8"}>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  {selected.isFuture
                    ? "The horizon ahead"
                    : `${selected.focusArea}`}
                </p>
                <h3 className="mt-4 font-sans text-3xl font-light leading-[1.1] tracking-[-0.03em] text-ice sm:text-4xl">
                  <span className="font-editorial text-[1.15em] italic text-icy">
                    {selected.year}
                  </span>{" "}
                  <span className="text-ice/35">—</span>{" "}
                  <span className="font-light">
                    {selected.title.charAt(0) + selected.title.slice(1).toLowerCase()}
                  </span>
                </h3>
                <p className="mt-6 max-w-[52ch] text-[16px] font-light leading-[1.85] text-muted">
                  {selected.detail}
                </p>

                {selected.relatedProjects && selected.relatedProjects.length > 0 && (
                  <div className="mt-8">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80">
                      Related projects
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selected.relatedProjects.map((project) => (
                        <span
                          key={project}
                          className="border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-ice/75"
                        >
                          {project}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selected.isFuture && (
                  <p className="mt-8 font-editorial text-lg italic text-icy/80">
                    The story continues beyond the map.
                  </p>
                )}
              </div>

              {selected.image ? (
                <figure className="lg:col-span-5 lg:col-start-8">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                    <Image
                      src={selected.image}
                      alt={selected.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover brightness-[0.86] saturate-[0.78]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(4,10,24,0.08) 0%, rgba(4,10,24,0.2) 60%, rgba(4,10,24,0.45) 100%)",
                      }}
                    />
                  </div>
                  <figcaption className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-muted/70">
                    {selected.year} — {selected.focusArea}
                  </figcaption>
                </figure>
              ) : (
                <div className="relative lg:col-span-4 lg:col-start-9">
                  <div className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 bg-gradient-to-b from-[#0A2048]/50 via-[#071530]/60 to-[#030A18]/80">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          selected.id === "nfak-incubator"
                            ? "radial-gradient(circle at 50% 40%, rgba(145, 223, 255, 0.24), transparent 30%), radial-gradient(ellipse 70% 50% at 50% 65%, rgba(36, 114, 240, 0.18), transparent 70%)"
                            : "radial-gradient(circle at 50% 38%, rgba(164, 217, 247, 0.28), transparent 28%), radial-gradient(circle at 50% 38%, rgba(164, 217, 247, 0.08), transparent 52%)",
                      }}
                    />
                    {/* decorative distant stars */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 300 380"
                      className="absolute inset-0 h-full w-full"
                    >
                      {[
                        [60, 70, 1.1],
                        [240, 90, 0.9],
                        [210, 280, 1.2],
                        [70, 310, 0.8],
                        [150, 60, 0.7],
                        [255, 210, 0.7],
                      ].map(([cx, cy, r], i) => (
                        <circle
                          key={i}
                          cx={cx}
                          cy={cy}
                          r={r}
                          fill="rgba(235,245,255,0.7)"
                          opacity={0.5}
                        />
                      ))}
                      <g transform="translate(150 170)">
                        <circle r="22" fill="rgba(164,217,247,0.12)" />
                        <circle r="10" fill="rgba(164,217,247,0.08)" />
                        <line x1="-10" y1="0" x2="10" y2="0" stroke="rgba(220,242,255,0.8)" strokeWidth="0.8" />
                        <line x1="0" y1="-10" x2="0" y2="10" stroke="rgba(220,242,255,0.8)" strokeWidth="0.8" />
                        <circle r="3.5" fill="#F4FAFF" style={{ filter: "drop-shadow(0 0 8px rgba(164,217,247,0.9))" }} />
                      </g>
                    </svg>
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-icy/70">
                        {selected.id === "nfak-incubator"
                          ? "Optional photo placeholder"
                          : "An open chapter"}
                      </p>
                      <p className="mt-2 text-[12px] font-light leading-[1.6] text-ice/60">
                        {selected.id === "nfak-incubator"
                          ? "Incubator experience or Demo Day moment."
                          : "A future milestone waiting to be named."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Final constellation moment */}
        <motion.div
          className="mt-16 flex flex-col items-center justify-center text-center md:mt-20"
          style={{ opacity: prefersReducedMotion ? 1 : finalMessageProgress }}
        >
          <div
            aria-hidden="true"
            className="mb-5 h-px w-24"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(164, 217, 247, 0.6), transparent)",
            }}
          />
          <p className="font-editorial text-[clamp(1.6rem,3.5vw,2.6rem)] italic leading-[1.2] tracking-[-0.01em] text-ice/90">
            Still becoming. Still building.
          </p>
          <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-muted/70">
            The constellation is still growing
          </p>
        </motion.div>
      </div>
    </section>
  );
}
