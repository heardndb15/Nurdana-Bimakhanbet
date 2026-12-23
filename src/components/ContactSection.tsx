"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { CONTACT_CONTENT, SITE_META, SOCIAL_LINKS, type SocialLink } from "@/data/site";
import { LightBeams } from "./LightBeams";
import { Reveal } from "./Reveal";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "email":
      return <Mail className="h-3.5 w-3.5" />;
    case "linkedin":
      return <Linkedin className="h-3.5 w-3.5" />;
    case "instagram":
      return <Instagram className="h-3.5 w-3.5" />;
    case "github":
      return <Github className="h-3.5 w-3.5" />;
    case "x":
      return (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-3.5 w-3.5 fill-current"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Safe fallback if clipboard API is unavailable
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#091F4E]/56 via-[#040D20]/66 to-[#02060F]/82 px-6 pb-12 pt-28 md:px-10 md:pt-36 lg:px-14 lg:pt-44"
    >
      <LightBeams variant="section" />
      <LightBeams variant="edges" className="opacity-55" />

      {/* Concentrated lower atmospheric blue illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px]"
        style={{
          background:
            "radial-gradient(ellipse 78% 84% at 50% 108%, rgba(36, 98, 214, 0.36), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 items-end gap-16 pb-24 lg:grid-cols-12 lg:pb-32">
          {/* Monumental editorial invitation */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.26em] text-muted">
                06 — {CONTACT_CONTENT.eyebrow}
              </p>
              <h2 className="font-sans text-[clamp(2.65rem,6.5vw,6.2rem)] font-light leading-[1.08] tracking-[-0.04em] text-ice sm:leading-[0.98]">
                Let&apos;s build
                <br />
                something{" "}
                <span className="font-editorial text-[1.12em] font-normal italic text-icy">
                  meaningful.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-8 max-w-[44ch] text-base font-light leading-[1.78] text-muted sm:text-[17px]">
                {CONTACT_CONTENT.supporting}
              </p>
            </Reveal>
          </div>

          {/* Translucent architectural glass directory */}
          <div className="lg:col-span-5">
            <div className="editorial-glass relative px-6 py-2 sm:px-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 8%, rgba(145, 223, 255, 0.45) 50%, transparent 92%)",
                }}
              />
              {SOCIAL_LINKS.map((link, idx) => {
                const isEmail = link.id === "email";
                const isLast = idx === SOCIAL_LINKS.length - 1;
                return (
                  <Reveal key={link.id} delay={0.1 + idx * 0.04}>
                    <div
                      className={`group flex items-center justify-between gap-4 py-5 transition-colors duration-300 ${
                        isLast ? "" : "border-b border-white/[0.1] hover:border-icy/30"
                      }`}
                    >
                      <a
                        href={link.href}
                        target={isEmail ? undefined : "_blank"}
                        rel={isEmail ? undefined : "noopener noreferrer"}
                        className="flex min-w-0 flex-1 items-center gap-4 focus:outline-none"
                      >
                        <span className="text-muted transition-colors group-hover:text-icy">
                          <SocialIcon id={link.id} />
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                            {link.label}
                          </span>
                          <span
                            className={`mt-0.5 block font-light text-ice transition-colors group-hover:text-icy ${
                              isEmail
                                ? "break-all text-[13px] sm:break-normal sm:text-[15px]"
                                : "truncate text-[15px]"
                            }`}
                          >
                            {link.handle}
                          </span>
                        </div>
                      </a>

                      <div className="flex shrink-0 items-center gap-3">
                        {isEmail && (
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(link.handle)}
                            aria-label="Copy email address"
                            className="p-2 text-muted transition-colors hover:text-icy"
                          >
                            {copied ? (
                              <Check className="h-3.5 w-3.5 text-icy" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                        <a
                          href={link.href}
                          target={isEmail ? undefined : "_blank"}
                          rel={isEmail ? undefined : "noopener noreferrer"}
                          aria-label={`Open ${link.label}`}
                          className="p-2 text-ice/70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-icy"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Minimalist magazine colophon */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            {SITE_META.copyright}
          </p>

          <a
            href="#home"
            className="editorial-link font-mono text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-ice"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
