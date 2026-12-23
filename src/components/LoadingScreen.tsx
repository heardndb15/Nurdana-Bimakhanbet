"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_META } from "@/data/site";

export function LoadingScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 520);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.48, ease: [0.19, 1, 0.22, 1] },
          }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#040A14]"
          aria-label="Loading portfolio"
        >
          <motion.span
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.36 }}
            className="font-editorial text-2xl italic tracking-[0.02em] text-ice/90"
          >
            {SITE_META.fullName}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
