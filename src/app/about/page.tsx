import type { Metadata } from "next";
import Image from "next/image";
import { AmbientBackdrop } from "@/components/AmbientBackdrop";
import { ContactSection } from "@/components/ContactSection";
import { CustomCursor } from "@/components/CustomCursor";
import { LightBeams } from "@/components/LightBeams";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About — Nurdana Bimakhanbet",
  description:
    "A personal editorial page about Nurdana Bimakhanbet — curiosity, technology, entrepreneurship, community, and creative work.",
};

const WHAT_I_DO = [
  { number: "01", title: "ENTREPRENEURSHIP", description: "Turning ideas into projects and exploring the startup ecosystem." },
  { number: "02", title: "TECHNOLOGY & AI", description: "Exploring artificial intelligence, software development and meaningful technology." },
  { number: "03", title: "ROBOTICS & ENGINEERING", description: "My technical background and experience in the FTC community." },
  { number: "04", title: "COMMUNITY BUILDING", description: "Creating opportunities, developing initiatives and connecting people." },
  { number: "05", title: "DESIGN & VISUAL STORYTELLING", description: "Presentation design, creative direction and communicating ideas visually." },
];

const EXPERIENCE = [
  { title: "HEARLESS", description: "My accessibility-focused startup.", href: "/#project-hearless" },
  { title: "FIRST INSPIRES", description: "An initiative focused on FTC community development, outreach and knowledge sharing.", href: "/#project-first-inspires" },
  { title: "FIRST INCLUSION", description: "An international initiative focused on accessibility and inclusion in robotics.", href: "/#project-first-inclusion" },
  { title: "NFAC INCUBATOR", description: "My entrepreneurial experience and alumni status.", href: "/#nfac" },
  { title: "FTC ROBOTICS", description: "My background in engineering, programming and robotics.", href: "/#project-ftc-robotics" },
];

const BEYOND_PHOTOS = [
  { src: "/images/journey/journey-photo-5.jpg", alt: "A personal photograph of Nurdana", label: "PERSONAL MOMENT", aspect: "aspect-[4/5]" },
  { src: "/images/journey/journey-photo-3.jpg", alt: "A personal photograph of Nurdana", label: "EVERYDAY LIFE", aspect: "aspect-[5/4]" },
  { src: "/images/journey/journey-photo-4.jpg", alt: "A personal photograph of Nurdana", label: "BEHIND THE SCENES", aspect: "aspect-[3/4]" },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-void text-ice">
      <CustomCursor />
      <AmbientBackdrop />
      <Navbar />

      <main className="relative z-10">
        <section className="relative overflow-hidden border-b border-white/[0.08] px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40 lg:px-14 lg:pb-36 lg:pt-44">
          <LightBeams variant="hero" className="opacity-80" />
          <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
            <Reveal className="lg:col-span-6">
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.26em] text-icy/80">ABOUT ME</p>
              <h1 className="font-sans text-[clamp(2.8rem,6vw,5.8rem)] font-light leading-[0.95] tracking-[-0.04em] text-ice">
                A curious mind,
                <br />
                <span className="font-editorial text-[1.12em] italic text-icy">always exploring.</span>
              </h1>
              <div className="mt-10 max-w-[58ch] space-y-5 text-base font-light leading-[1.9] text-muted sm:text-lg">
                <p>I&apos;m a young entrepreneur, technology enthusiast and community builder from Kazakhstan.</p>
                <p>I enjoy exploring the intersection of technology, creativity and social impact. What started as curiosity about robotics gradually grew into something much bigger: building products, launching initiatives and creating opportunities for people around me.</p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5 lg:col-start-8" delay={0.1}>
              <figure className="relative">
                <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#08152C] shadow-[0_34px_90px_-24px_rgba(0,6,22,0.82)]">
                  <Image src="/images/journey/journey-photo-4.jpg" alt="Portrait photograph of Nurdana Bimakhanbet" fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover object-[center_20%] brightness-[0.94] saturate-[0.86]" />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#030A18]/45 via-transparent to-transparent" />
                </div>
                <figcaption className="editorial-glass-subtle mt-0 flex items-center justify-between border-t-0 px-5 py-4">
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-ice/85">Nurdana Bimakhanbet</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">Kazakhstan</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>

        <section className="relative overflow-hidden px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40">
          <LightBeams variant="edges" className="opacity-45" />
          <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#08152C]">
                <Image src="/images/journey/journey-photo-3.jpg" alt="A personal photograph of Nurdana" fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover brightness-[0.9] saturate-[0.82]" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#030A18]/35 via-transparent to-transparent" />
              </div>
            </Reveal>
            <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-10" delay={0.08}>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-icy/80">02 — MY STORY</p>
              <h2 className="font-sans text-[clamp(2.2rem,4.6vw,4.2rem)] font-light leading-[1.02] tracking-[-0.035em] text-ice">
                Curiosity drives
                <br />
                <span className="font-editorial italic text-icy">everything I do.</span>
              </h2>
              <div className="mt-8 space-y-5 text-[15px] font-light leading-[1.9] text-muted sm:text-base">
                <p>My journey began with robotics. Being part of the FIRST Tech Challenge community introduced me to engineering, programming and the importance of teamwork.</p>
                <p>Over time, my interests expanded beyond building robots. I became interested in entrepreneurship, artificial intelligence, accessibility and the ways technology can solve real-world problems.</p>
                <p>This curiosity led me to create Hearless, an accessibility-focused startup, and become involved in initiatives such as FIRST INSPIRES and FIRST INCLUSION.</p>
                <p>I also became an NFAC Incubator alumna, gaining experience in the startup ecosystem and learning more about turning ideas into meaningful products.</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="relative border-t border-white/[0.08] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40">
          <div className="mx-auto w-full max-w-[1440px]">
            <Reveal>
              <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-icy/80">03 — WHAT I DO</p>
              <h2 className="max-w-[900px] font-sans text-[clamp(2.2rem,4.8vw,4.4rem)] font-light leading-[1.04] tracking-[-0.035em] text-ice">
                Areas where curiosity becomes <span className="font-editorial italic text-icy">action.</span>
              </h2>
            </Reveal>
            <div className="mt-14 grid grid-cols-1 border-t border-white/[0.1] md:grid-cols-2 xl:grid-cols-5">
              {WHAT_I_DO.map((item, i) => (
                <Reveal key={item.number} delay={i * 0.04}>
                  <div className="group h-full border-b border-white/[0.1] px-0 py-7 transition-colors duration-300 hover:bg-white/[0.02] md:px-6 xl:min-h-[220px] xl:border-b-0 xl:border-r xl:last:border-r-0">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-icy/70">{item.number}</span>
                    <h3 className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-ice">{item.title}</h3>
                    <p className="mt-3 max-w-[28ch] text-sm font-light leading-[1.75] text-muted">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#06122C]/55 via-[#040D20]/72 to-[#030812]/84 px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40">
          <LightBeams variant="aurora" />
          <div className="relative z-10 mx-auto w-full max-w-[1440px]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-7">
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-icy/80">04 — EXPERIENCE & INITIATIVES</p>
                <h2 className="font-sans text-[clamp(2.2rem,4.8vw,4.4rem)] font-light leading-[1.04] tracking-[-0.035em] text-ice">
                  Projects, communities,<br /><span className="font-editorial italic text-icy">and real experiences.</span>
                </h2>
              </Reveal>
              <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
                <p className="text-sm font-light leading-[1.8] text-muted">Each initiative reflects a different part of my journey — from robotics and accessibility to entrepreneurship and community building.</p>
              </Reveal>
            </div>
            <div className="mt-14 grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 xl:grid-cols-5">
              {EXPERIENCE.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.04}>
                  <a href={item.href} className="group flex h-full min-h-[220px] flex-col justify-between bg-[#050E1F]/90 p-6 transition-colors duration-300 hover:bg-[#081733]">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-icy/80">{item.title}</p>
                      <p className="mt-4 text-sm font-light leading-[1.75] text-muted">{item.description}</p>
                    </div>
                    <span className="mt-8 font-mono text-[9px] uppercase tracking-[0.2em] text-ice/60 transition-colors group-hover:text-icy">View section →</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative border-t border-white/[0.08] px-6 py-24 md:px-10 md:py-32 lg:px-14 lg:py-40">
          <div className="mx-auto w-full max-w-[1440px]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-7">
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.26em] text-icy/80">05 — BEYOND THE PROJECTS</p>
                <h2 className="font-sans text-[clamp(2.2rem,4.8vw,4.4rem)] font-light leading-[1.04] tracking-[-0.035em] text-ice">
                  There is more to me<br /><span className="font-editorial italic text-icy">than what I build.</span>
                </h2>
              </Reveal>
              <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.08}>
                <p className="text-sm font-light leading-[1.8] text-muted">A small personal glimpse — moments, everyday life, and the atmosphere behind the work.</p>
              </Reveal>
            </div>
            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
              <Reveal className="md:col-span-5" delay={0.04}>
                <figure>
                  <div className={`relative overflow-hidden border border-white/10 bg-[#08152C] ${BEYOND_PHOTOS[0].aspect}`}>
                    <Image src={BEYOND_PHOTOS[0].src} alt={BEYOND_PHOTOS[0].alt} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover brightness-[0.9] saturate-[0.82]" />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80"><span>{BEYOND_PHOTOS[0].label}</span><span>01</span></figcaption>
                </figure>
              </Reveal>
              <Reveal className="md:col-span-7 md:pt-16" delay={0.1}>
                <figure>
                  <div className={`relative overflow-hidden border border-white/10 bg-[#08152C] ${BEYOND_PHOTOS[1].aspect}`}>
                    <Image src={BEYOND_PHOTOS[1].src} alt={BEYOND_PHOTOS[1].alt} fill sizes="(max-width: 768px) 100vw, 58vw" className="object-cover brightness-[0.9] saturate-[0.82]" />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80"><span>{BEYOND_PHOTOS[1].label}</span><span>02</span></figcaption>
                </figure>
              </Reveal>
              <Reveal className="md:col-span-4 md:col-start-3" delay={0.14}>
                <figure>
                  <div className={`relative overflow-hidden border border-white/10 bg-[#08152C] ${BEYOND_PHOTOS[2].aspect}`}>
                    <Image src={BEYOND_PHOTOS[2].src} alt={BEYOND_PHOTOS[2].alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover brightness-[0.9] saturate-[0.82]" />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-muted/80"><span>{BEYOND_PHOTOS[2].label}</span><span>03</span></figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-white/[0.08] px-6 py-28 md:px-10 md:py-36 lg:px-14 lg:py-44">
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#071C47]/60 via-[#0A2358]/35 to-[#030812]/90" />
          <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 45% at 50% 35%, rgba(49,141,255,0.22), transparent 70%), radial-gradient(ellipse 30% 25% at 70% 60%, rgba(145,223,255,0.12), transparent 70%)" }} />
          <LightBeams variant="hero" className="opacity-70" />
          <div aria-hidden="true" className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:160px_160px] opacity-[0.12]" />
          <div className="relative z-10 mx-auto max-w-[980px] text-center">
            <Reveal>
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.26em] text-icy/80">06 — WHAT&apos;S NEXT?</p>
              <h2 className="font-sans text-[clamp(2.4rem,5.8vw,5.2rem)] font-light leading-[1] tracking-[-0.04em] text-ice">
                Still curious.<br /><span className="font-editorial italic text-icy">Still creating. Still becoming.</span>
              </h2>
              <p className="mx-auto mt-8 max-w-[620px] text-base font-light leading-[1.9] text-muted sm:text-lg">I&apos;m still figuring things out, trying new directions and building things that matter to me.</p>
              <p className="mx-auto mt-5 max-w-[620px] text-base font-light leading-[1.9] text-muted sm:text-lg">I believe the most interesting part of any journey is knowing that there is always something more to explore.</p>
            </Reveal>
          </div>
        </section>
      </main>

      <ContactSection />
    </div>
  );
}
