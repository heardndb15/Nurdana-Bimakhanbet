"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS, PROJECTS_CONTENT, type ProjectItem } from "@/data/site";
import { LightBeams } from "./LightBeams";
import { ProjectShowcase } from "./ProjectShowcase";
import { Reveal } from "./Reveal";

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  const isExternal = (href: string) =>
    href.startsWith("http://") || href.startsWith("https://");

  return (
    <section
      id="projects"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#0A2358]/64 via-[#051026]/82 to-[#030812]/88 px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-44"
    >
      <LightBeams variant="aurora" />
      <LightBeams variant="edges" className="opacity-70" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        {/* Varied section header — right-aligned micro-note with left display headline */}
        <div className="mb-20 grid grid-cols-1 gap-8 border-b border-white/[0.08] pb-12 lg:mb-28 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
              02 — {PROJECTS_CONTENT.eyebrow}
            </p>
            <h2 className="font-sans text-[clamp(2.4rem,5.2vw,4.8rem)] font-light leading-[1.0] tracking-[-0.035em] text-ice">
              Things I&apos;ve built.
              <br />
              <span className="font-editorial text-[1.12em] font-normal italic text-icy">
                Communities
              </span>{" "}
              I&apos;ve created.
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:text-right" delay={0.1}>
            <p className="ml-auto max-w-[30ch] text-sm font-light leading-[1.7] text-muted">
              {PROJECTS_CONTENT.subnote}
            </p>
          </Reveal>
        </div>

        {/* Distinct editorial case-study spreads with generous vertical rhythm */}
        <div className="space-y-28 md:space-y-36 lg:space-y-44">
          {PROJECTS.map((project, index) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              index={index}
              onOpenDetail={setSelected}
            />
          ))}
        </div>
      </div>

      {/* Gallery-grade Case Study Sheet Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#02060E]/88 p-4 backdrop-blur-md sm:p-6 md:p-10"
          >
            <motion.div
              key="project-modal-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.34, ease: [0.19, 1, 0.22, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-glass relative max-h-[92svh] w-full max-w-4xl overflow-y-auto"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 10%, rgba(145, 223, 255, 0.52) 50%, transparent 90%)",
                }}
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="fixed right-7 top-7 z-20 flex h-10 w-10 items-center justify-center border border-white/20 bg-[#040A14]/85 text-ice transition-colors hover:border-icy hover:text-icy sm:absolute sm:right-5 sm:top-5"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy">
                {selected.image ? (
                  <Image
                    src={selected.image}
                    alt={selected.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-cover brightness-[0.9] saturate-[0.86]"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0B2454] via-[#081634] to-[#030A16]">
                    <div aria-hidden="true" className="absolute inset-0" style={{background:"radial-gradient(ellipse 55% 45% at 35% 30%, rgba(49,141,255,0.28), transparent 70%), radial-gradient(ellipse 35% 35% at 70% 65%, rgba(145,223,255,0.16), transparent 70%)"}} />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060E1B] via-transparent to-transparent"
                />
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-ice/70">{selected.visualCaption}</p>
                </div>
              </div>

              <div className="p-7 sm:p-10 lg:p-12">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-icy/85">
                  Project {selected.number} — {selected.categories.join(" · ")}
                </p>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-editorial text-5xl font-normal italic leading-none text-ice sm:text-6xl"
                >
                  {selected.title}
                </h3>

                <p className="mt-6 max-w-[60ch] text-base font-light leading-[1.78] text-ice/90 sm:text-lg">
                  {selected.description}
                </p>

                <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/[0.1] pt-8 sm:grid-cols-2">
                  <div className="space-y-6">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                        My Role
                      </p>
                      <p className="mt-1.5 text-base font-normal text-ice">
                        {selected.role}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                        Main Purpose
                      </p>
                      <p className="mt-1.5 text-sm font-light leading-[1.72] text-muted">
                        {selected.purpose}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                      Key Activities &amp; Contributions
                    </p>
                    <ul className="mt-2.5 space-y-2.5 text-sm font-light leading-[1.66] text-ice/85">
                      {selected.contributions.map((item, i) => (
                        <li key={i}>— {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.1] pt-6">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                    {selected.visualCaption}
                  </span>

                  {isExternal(selected.href) ? (
                    <a
                      href={selected.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-mono text-[10px] uppercase tracking-[0.22em] text-ice hover:text-icy"
                    >
                      <span>Open Link</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      onClick={() => setSelected(null)}
                      className="editorial-link font-mono text-[10px] uppercase tracking-[0.22em] text-ice hover:text-icy"
                    >
                      <span>Connect About This Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
