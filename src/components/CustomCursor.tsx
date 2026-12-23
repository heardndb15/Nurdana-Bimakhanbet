"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "link" | "project">("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 900, damping: 55, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 55, mass: 0.2 });

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 32, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 32, mass: 0.55 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!fine || reduced) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("[data-cursor='project']")) {
        setMode("project");
      } else if (
        target.closest("a, button, [role='button'], input, textarea")
      ) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isProject = mode === "project";
  const isLink = mode === "link";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block"
    >
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isProject ? 68 : isLink ? 38 : 26,
          height: isProject ? 68 : isLink ? 38 : 26,
          opacity: visible ? 1 : 0,
          borderColor: isProject
            ? "rgba(238, 242, 247, 0.55)"
            : isLink
              ? "rgba(238, 242, 247, 0.42)"
              : "rgba(238, 242, 247, 0.22)",
          backgroundColor: isProject
            ? "rgba(4, 10, 20, 0.55)"
            : "rgba(4, 10, 20, 0)",
        }}
        transition={{ duration: 0.22, ease: [0.19, 1, 0.22, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        <motion.span
          animate={{ opacity: isProject ? 1 : 0 }}
          transition={{ duration: 0.16 }}
          className="font-editorial text-xs italic tracking-[0.04em] text-ice"
        >
          View
        </motion.span>
      </motion.div>

      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !isProject ? 1 : 0,
          scale: isLink ? 0.5 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0 h-1 w-1 rounded-full bg-ice"
      />
    </div>
  );
}
