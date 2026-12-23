"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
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
  images?: string[];
  imageAlt?: string;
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
  onSelect: (i: number, trigger?: HTMLElement | null) => void;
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
        onClick={(e) => onSelect(index, e.currentTarget as unknown as HTMLElement)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(index, e.currentTarget as unknown as HTMLElement);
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
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const nodes: StarNode[] = useMemo(
    () =>
      MILESTONES.map((m, i) => ({
        ...m,
        point: STAR_POINTS[i] ?? STAR_POINTS[STAR_POINTS.length - 1],
        isFuture: m.id === "next",
        featured: m.id === "nfac-incubator",
      })),
    [],
  );

  const mapRef = useRef<HTMLDivElement | null>(null);
  const isMapInView = useInView(mapRef, { once: true, margin: "-15% 0px -20% 0px" });
  const journeyProgress = useMotionValue(prefersReducedMotion ? 1 : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      journeyProgress.set(1);
      return;
    }
    if (!isMapInView) return;
    const controls = animate(journeyProgress, 1, {
      duration: 2.8,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [isMapInView, journeyProgress, prefersReducedMotion]);

  // Stage mapping (in-view reveal so it always plays reliably)
  const originDraw = useSegmentProgress(journeyProgress, 0.0, 0.16);
  const starProgresses = [
    useSegmentProgress(journeyProgress, 0.08, 0.22),
    useSegmentProgress(journeyProgress, 0.22, 0.36),
    useSegmentProgress(journeyProgress, 0.36, 0.5),
    useSegmentProgress(journeyProgress, 0.5, 0.66),
    useSegmentProgress(journeyProgress, 0.74, 0.9),
  ];
  const lineProgresses = [
    useSegmentProgress(journeyProgress, 0.16, 0.32),
    useSegmentProgress(journeyProgress, 0.32, 0.48),
    useSegmentProgress(journeyProgress, 0.48, 0.64),
    useSegmentProgress(journeyProgress, 0.66, 0.84),
  ];
  const lineDashOffsets = [
    useTransform(lineProgresses[0], (v) => 1 - v),
    useTransform(lineProgresses[1], (v) => 1 - v),
    useTransform(lineProgresses[2], (v) => 1 - v),
    useTransform(lineProgresses[3], (v) => 1 - v),
  ];
  const originDashOffset = useTransform(originDraw, (v) => 1 - v);
  const constellationGlow = useSegmentProgress(journeyProgress, 0.55, 0.85);
  const nebulaBOpacity = useTransform(constellationGlow, [0, 1], [0.1, 0.75]);
  const finalMessageProgress = useSegmentProgress(journeyProgress, 0.78, 0.95);

  const selected = nodes[selectedIndex] ?? nodes[0];

  const selectedImages = useMemo(() => {
    const imgs = selected.images?.length ? selected.images : selected.image ? [selected.image] : [];
    return imgs;
  }, [selected]);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [selectedIndex]);

  useEffect(() => {
    if (!isPanelOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsPanelOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const id = window.setTimeout(() => closeButtonRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(id);
    };
  }, [isPanelOpen]);

  useEffect(() => {
    if (!isPanelOpen && lastTriggerRef.current) {
      lastTriggerRef.current.focus();
    }
  }, [isPanelOpen]);

  const handleSelect = (index: number, trigger?: HTMLElement | null) => {
    setSelectedIndex(index);
    setIsPanelOpen(true);
    if (trigger) lastTriggerRef.current = trigger;
  };

  const closePanel = () => setIsPanelOpen(false);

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
          <div ref={mapRef} className="relative mx-auto w-full">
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
                    onClick={(e) => handleSelect(index, e.currentTarget)}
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
        {/* Selection hint */}
        <div className="mt-14 flex items-center justify-between gap-6 border-t border-white/[0.08] pt-6 md:mt-16">
          <p className="max-w-[46ch] text-sm font-light leading-[1.7] text-muted">
            Select a star on the constellation to open the full story behind each milestone.
          </p>
          <button
            type="button"
            onClick={(e) => handleSelect(selectedIndex, e.currentTarget)}
            className="hidden shrink-0 border border-white/12 bg-white/[0.02] px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-ice/75 transition-colors duration-300 hover:border-icy/35 hover:text-icy sm:inline-flex"
          >
            Open selected chapter
          </button>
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

      {/* Milestone detail panel (fixed overlay to avoid clipping) */}
      <AnimatePresence>
        {isPanelOpen && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6 md:p-8"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.19, 1, 0.22, 1] }}
            aria-hidden={!isPanelOpen}
          >
            <button
              type="button"
              aria-label="Close milestone panel"
              className="absolute inset-0 bg-[#020812]/68 backdrop-blur-[10px]"
              onClick={closePanel}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.year} ${selected.title}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 28, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 20, scale: 0.985 }
              }
              transition={{ duration: 0.34, ease: [0.19, 1, 0.22, 1] }}
              className="relative z-10 flex max-h-[92dvh] w-full max-w-[1180px] flex-col overflow-hidden border border-white/12 bg-[#07142A]/78 shadow-[0_24px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:max-h-[88dvh]"
              style={{
                boxShadow:
                  "0 24px 90px rgba(0,0,0,0.55), inset 0 1px 0 rgba(220,242,255,0.16), 0 0 0 1px rgba(145,223,255,0.06)",
              }}
            >
              {/* top reflection line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 5%, rgba(145, 223, 255, 0.55) 35%, rgba(220,242,255,0.75) 50%, rgba(145, 223, 255, 0.45) 65%, transparent 95%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 top-0 h-40 w-56 rotate-[-18deg] rounded-full bg-icy/10 blur-3xl"
              />

              {/* Header */}
              <div className="flex items-start justify-between gap-6 border-b border-white/[0.08] px-5 py-4 sm:px-7 sm:py-5">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-icy/80">
                    Journey milestone
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {selected.focusArea}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closePanel}
                  className="inline-flex shrink-0 items-center gap-2 border border-white/12 bg-white/[0.03] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-ice/80 transition-colors duration-300 hover:border-icy/35 hover:text-icy focus:outline-none focus-visible:ring-1 focus-visible:ring-icy/60"
                >
                  <span aria-hidden="true" className="text-sm leading-none">×</span>
                  Close
                </button>
              </div>

              {/* Scrollable content */}
              <div className="overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 sm:py-7 md:px-8 md:py-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="min-w-0 lg:col-span-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                      {selected.year}
                    </p>
                    <h3 className="mt-4 font-sans text-[clamp(1.9rem,4vw,3.3rem)] font-light leading-[1.06] tracking-[-0.035em] text-ice">
                      <span className="font-editorial text-[1.12em] italic text-icy">
                        {selected.year}
                      </span>{" "}
                      <span className="text-ice/30">/</span>{" "}
                      <span className="block mt-2 text-[0.72em] tracking-[-0.01em] text-ice/92 sm:inline sm:mt-0">
                        {selected.title.charAt(0) + selected.title.slice(1).toLowerCase()}
                      </span>
                    </h3>

                    <p className="mt-6 max-w-[52ch] text-[15px] font-light leading-[1.85] text-muted sm:text-[16px]">
                      {selected.detail}
                    </p>

                    <div className="mt-8 border-t border-white/[0.08] pt-5">
                      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted/75">
                        Category
                      </p>
                      <p className="mt-2 text-sm font-light tracking-[0.04em] text-ice/85">
                        {selected.focusArea}
                      </p>
                    </div>

                    {selected.relatedProjects && selected.relatedProjects.length > 0 && (
                      <div className="mt-6">
                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted/75">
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

                    {selected.linkHref && selected.linkLabel ? (
                      <a
                        href={selected.linkHref}
                        onClick={() => setSelectedId(null)}
                        className="mt-6 inline-flex font-mono text-[10px] uppercase tracking-[0.2em] text-icy/90 underline decoration-white/20 underline-offset-4 transition-colors hover:text-icy"
                      >
                        {selected.linkLabel}
                      </a>
                    ) : null}

                    {selected.isFuture && (
                      <p className="mt-8 font-editorial text-lg italic text-icy/80">
                        The story continues beyond the map.
                      </p>
                    )}
                  </div>

                  <div className="min-w-0 lg:col-span-7">
                    {selectedImages.length > 0 ? (
                      <div className="space-y-3">
                        <div className="relative overflow-hidden border border-white/10 bg-[#050D1C]">
                          <div className="relative aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/4.8]">
                            <Image
                              src={selectedImages[activeImageIndex] ?? selectedImages[0]}
                              alt={selected.imageAlt ?? selected.title}
                              fill
                              sizes="(max-width: 1024px) 100vw, 58vw"
                              className="object-contain object-center brightness-[0.96] saturate-[0.9]"
                              priority={false}
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0"
                              style={{
                                background:
                                  "linear-gradient(180deg, rgba(6,18,40,0.06) 0%, rgba(6,18,40,0.10) 35%, rgba(3,10,22,0.42) 100%), radial-gradient(ellipse 60% 45% at 70% 20%, rgba(145,223,255,0.10), transparent 70%)",
                              }}
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                              style={{
                                background:
                                  "linear-gradient(180deg, transparent, rgba(3,10,22,0.55))",
                              }}
                            />
                          </div>
                          <div className="flex items-end justify-between gap-4 border-t border-white/[0.08] bg-[#061225]/70 px-4 py-3 backdrop-blur-sm">
                            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted/75">
                              {selected.year} — {selected.focusArea}
                            </p>
                            {selectedImages.length > 1 && (
                              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-icy/70">
                                {activeImageIndex + 1} / {selectedImages.length}
                              </p>
                            )}
                          </div>
                        </div>

                        {selectedImages.length > 1 && (
                          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                            {selectedImages.map((img, idx) => (
                              <button
                                key={`${selected.id}-img-${idx}`}
                                type="button"
                                onClick={() => setActiveImageIndex(idx)}
                                className={`relative aspect-[4/5] overflow-hidden border transition-all duration-300 ${
                                  idx === activeImageIndex
                                    ? "border-icy/55 shadow-[0_0_0_1px_rgba(145,223,255,0.2)]"
                                    : "border-white/10 opacity-70 hover:opacity-100 hover:border-white/25"
                                }`}
                                aria-label={`Show image ${idx + 1} for ${selected.title}`}
                                aria-pressed={idx === activeImageIndex}
                              >
                                <Image
                                  src={img}
                                  alt=""
                                  fill
                                  sizes="120px"
                                  className="object-cover object-center brightness-[0.86] saturate-[0.8]"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="relative min-h-[320px] overflow-hidden border border-white/10 bg-gradient-to-b from-[#0A2048]/50 via-[#071530]/60 to-[#030A18]/80 sm:min-h-[420px]">
                        <div
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={{
                            background:
                              selected.id === "nfac-incubator"
                                ? "radial-gradient(circle at 50% 40%, rgba(145, 223, 255, 0.24), transparent 30%), radial-gradient(ellipse 70% 50% at 50% 65%, rgba(36, 114, 240, 0.18), transparent 70%)"
                                : "radial-gradient(circle at 50% 38%, rgba(164, 217, 247, 0.28), transparent 28%), radial-gradient(circle at 50% 38%, rgba(164, 217, 247, 0.08), transparent 52%)",
                          }}
                        />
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
                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-icy/70">
                            {selected.id === "nfac-incubator"
                              ? "Optional photo placeholder"
                              : "An open chapter"}
                          </p>
                          <p className="mt-2 max-w-[34ch] text-[12px] font-light leading-[1.7] text-ice/60">
                            {selected.id === "nfac-incubator"
                              ? "A space reserved for an incubator experience or Demo Day photograph."
                              : "A future milestone waiting to be named."}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
