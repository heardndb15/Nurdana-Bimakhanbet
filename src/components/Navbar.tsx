"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_META } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.location.pathname === "/about") {
      setActiveId("about");
      return;
    }
    const sectionIds = NAV_ITEMS
      .map((item) => item.href)
      .filter((href) => href.startsWith("/#"))
      .map((href) => href.replace("/#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-icy/15 bg-[#030812]/78 py-4 backdrop-blur-lg"
            : "border-b border-transparent bg-transparent py-7"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Editorial masthead wordmark */}
          <a
            href="#home"
            className="text-[12px] font-medium uppercase tracking-[0.28em] text-ice transition-opacity duration-300 hover:opacity-75"
          >
            {SITE_META.brand}
          </a>

          {/* Desktop Navigation — clean slash-separated editorial index */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 font-mono text-[10px] tracking-[0.22em] transition-colors duration-300 ${
                    isActive ? "text-ice" : "text-muted hover:text-ice"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 36,
                      }}
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-icy/80"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Subtle right edition mark on desktop */}
          <span className="hidden font-mono text-[10px] tracking-[0.2em] text-muted/75 lg:inline">
            KZ / 2026
          </span>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 items-center justify-center border border-white/15 text-ice transition-colors hover:border-icy/50 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Index */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#040A14] px-7 pb-12 pt-32 md:hidden"
          >
            <nav className="flex flex-col border-t border-white/10">
              {NAV_ITEMS.map((item, index) => {
                const id = item.href.startsWith("/#") ? item.href.replace("/#", "") : item.href.replace("/", "");
                const isActive = activeId === id;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.04,
                      ease: [0.19, 1, 0.22, 1],
                    }}
                    className={`flex items-baseline justify-between border-b border-white/10 py-5 ${
                      isActive ? "text-icy" : "text-ice"
                    }`}
                  >
                    <span className="font-editorial text-5xl font-normal italic leading-none">
                      {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.22em] text-muted">
                      0{index + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-muted">
              <span>{SITE_META.fullName.toUpperCase()}</span>
              <span>{SITE_META.location.toUpperCase()}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
