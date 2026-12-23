export interface NavItem {
  label: string;
  href: string;
}

export interface AboutTheme {
  number: string;
  title: string;
  description: string;
}

export interface ProjectLighting {
  primaryGlow: string;
  secondaryGlow: string;
  spotlight: string;
  borderGlow: string;
  accentHex: string;
  auraClass: string;
  tagBorder: string;
  labelColor: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  categories: string[];
  description: string;
  image: string;
  imageAlt: string;
  /** External URL or internal destination. Update freely when project sites are live. */
  href: string;
  ctaLabel: string;
  role: string;
  purpose: string;
  contributions: string[];
  visualCaption: string;
  layout: "wide-left" | "wide-right";
  lighting: ProjectLighting;
}

export interface MilestoneItem {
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
}

export interface BeyondItem {
  id: string;
  label: string;
  caption: string;
  image?: string;
  placeholderNote?: string;
  slot: "feature-tall" | "wide-top" | "square-mid" | "wide-bottom" | "accent-vertical";
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  id: "email" | "linkedin" | "instagram" | "github" | "x";
  label: string;
  handle: string;
  href: string;
  /** Set true to indicate placeholder URL awaiting personal account link */
  isPlaceholder?: boolean;
}

export const SITE_META = {
  brand: "NURDANA",
  fullName: "Nurdana Bimakhanbet",
  location: "Kazakhstan",
  copyright: "© 2026 NURDANA BIMAKHANBET. ALL RIGHTS RESERVED.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "JOURNEY", href: "#journey" },
  { label: "CONTACT", href: "#contact" },
];

export const HERO_CONTENT = {
  label: "INNOVATOR · BUILDER · COMMUNITY CREATOR",
  headline: "Building ideas into impact.",
  supporting:
    "I create, lead and explore projects at the intersection of technology, accessibility and innovation.",
  primaryCta: {
    label: "EXPLORE MY WORK",
    href: "#projects",
  },
  secondaryCta: {
    label: "GET TO KNOW ME",
    href: "#about",
  },
};

export const ABOUT_CONTENT = {
  eyebrow: "ABOUT",
  headline: "More than just a title.",
  paragraphs: [
    "I'm Nurdana — a young innovator, developer and community builder from Kazakhstan.",
    "My journey started with robotics and grew into something much bigger: building technology, creating communities and exploring how innovation can make the world more accessible.",
    "I believe meaningful ideas should go beyond technology. They should create opportunities and make a difference.",
  ],
  portrait: {
    /** Replace public/images/about-portrait.jpg with your personal portrait photo anytime */
    src: "/images/about-portrait.jpg",
    alt: "Editorial architectural light monolith portrait placeholder for Nurdana Bimakhanbet",
    caption: "PORTRAIT STUDY",
    subcaption: "Kazakhstan",
  },
  themes: [
    {
      number: "01",
      title: "TECHNOLOGY",
      description: "Building solutions and exploring new possibilities.",
    },
    {
      number: "02",
      title: "LEADERSHIP",
      description: "Bringing people together and turning ideas into action.",
    },
    {
      number: "03",
      title: "IMPACT",
      description: "Making innovation more accessible.",
    },
  ] as AboutTheme[],
};

export const PROJECTS_CONTENT = {
  eyebrow: "SELECTED PROJECTS",
  headline: "Things I've built. Communities I've created.",
  subnote:
    "Four initiatives across accessibility, robotics, education, and community.",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "hearless",
    number: "01",
    title: "HEARLESS",
    categories: ["AI", "ACCESSIBILITY", "FOUNDER"],
    description:
      "An AI-powered accessibility project designed to make communication more accessible for deaf and hard-of-hearing people.",
    image: "/images/project-hearless.jpg",
    imageAlt:
      "Minimalist dark glass device displaying an icy-cyan soundwave transforming into live caption bars in electric blue light",
    href: "#project-hearless",
    ctaLabel: "VIEW PROJECT",
    role: "Founder & Concept Lead",
    purpose:
      "Lower everyday communication barriers by translating spoken sound into clear, real-time visual support.",
    contributions: [
      "Originating the Hearless concept and human-centered accessibility vision.",
      "Designing mobile-first live captioning flows and clear interface patterns.",
      "Exploring AI speech tools to make everyday conversations more inclusive.",
    ],
    visualCaption: "AI Accessibility Interface · Live Captioning Concept",
    layout: "wide-left",
    lighting: {
      primaryGlow: "rgba(49, 141, 255, 0.34)",
      secondaryGlow: "rgba(145, 223, 255, 0.24)",
      spotlight: "rgba(86, 185, 255, 0.28)",
      borderGlow: "rgba(145, 223, 255, 0.72)",
      accentHex: "#91DFFF",
      auraClass: "from-[#318DFF]/25 via-[#91DFFF]/10 to-transparent",
      tagBorder: "border-[#91DFFF]/30 bg-[#318DFF]/10 text-[#C8EEFF]",
      labelColor: "text-[#91DFFF]",
    },
  },
  {
    id: "ftc-robotics",
    number: "02",
    title: "FTC ROBOTICS",
    categories: ["ROBOTICS", "ENGINEERING", "PROGRAMMING"],
    description:
      "My journey through competitive robotics, engineering, programming and collaborative problem-solving.",
    image: "/images/project-ftc.jpg",
    imageAlt:
      "Macro photograph of anodized aluminum robotics channels, bevel gears, and carbon fiber plates under metallic blue lighting",
    href: "#project-ftc-robotics",
    ctaLabel: "VIEW PROJECT",
    role: "Robotics Developer & Team Contributor",
    purpose:
      "Design, program, and iterate on competition-ready robots while practicing engineering discipline under real constraints.",
    contributions: [
      "Collaborative mechanical prototyping and precision problem-solving.",
      "Programming autonomous and driver-controlled robot systems.",
      "Iterating through testing cycles, debugging, and team coordination.",
    ],
    visualCaption: "Drivetrain & Control Systems · FIRST Tech Challenge",
    layout: "wide-right",
    lighting: {
      primaryGlow: "rgba(82, 134, 196, 0.32)",
      secondaryGlow: "rgba(165, 200, 232, 0.16)",
      spotlight: "rgba(128, 178, 226, 0.24)",
      borderGlow: "rgba(165, 205, 240, 0.58)",
      accentHex: "#B5D4F2",
      auraClass: "from-[#4E7EB5]/22 via-[#98BDD9]/10 to-transparent",
      tagBorder: "border-[#9BBFE0]/30 bg-[#4A76A8]/12 text-[#D2E4F5]",
      labelColor: "text-[#B5D4F2]",
    },
  },
  {
    id: "first-inclusion",
    number: "03",
    title: "FIRST INCLUSION",
    categories: ["INCLUSION", "COMMUNITY", "LEADERSHIP"],
    description:
      "An international initiative working to make FIRST Tech Challenge more inclusive and accessible.",
    image: "/images/project-inclusion.jpg",
    imageAlt:
      "Luminous cyan orbital arcs connecting illuminated observatory beacons across a deep navy horizon symbolizing global inclusion",
    href: "#project-first-inclusion",
    ctaLabel: "VIEW PROJECT",
    role: "Initiative Builder & Community Organizer",
    purpose:
      "Break down participation barriers so robotics communities welcome learners across different backgrounds and abilities.",
    contributions: [
      "Shaping international outreach centered on inclusive participation.",
      "Connecting mentors, advocates, and teams around accessible practices.",
      "Building shared spaces where every student can see a place in STEM.",
    ],
    visualCaption: "International Accessibility & Inclusion Initiative",
    layout: "wide-left",
    lighting: {
      primaryGlow: "rgba(104, 212, 245, 0.26)",
      secondaryGlow: "rgba(145, 223, 255, 0.22)",
      spotlight: "rgba(145, 223, 255, 0.26)",
      borderGlow: "rgba(145, 223, 255, 0.65)",
      accentHex: "#A4E6FF",
      auraClass: "from-[#91DFFF]/20 via-[#318DFF]/8 to-transparent",
      tagBorder: "border-[#91DFFF]/32 bg-[#91DFFF]/10 text-[#D4F3FF]",
      labelColor: "text-[#A4E6FF]",
    },
  },
  {
    id: "first-inspires",
    number: "04",
    title: "FIRST INSPIRES",
    categories: ["EDUCATION", "OUTREACH", "COMMUNITY"],
    description:
      "A platform connecting FTC teams through shared experiences, outreach, education and inspiration.",
    image: "/images/project-inspires.jpg",
    imageAlt:
      "Wide midnight horizon illuminated by interconnected electric blue constellation arcs representing connected robotics teams",
    href: "#project-first-inspires",
    ctaLabel: "VIEW PROJECT",
    role: "Community Builder & Outreach Creator",
    purpose:
      "Turn individual team lessons into collective momentum through shared stories, education, and cross-team connection.",
    contributions: [
      "Connecting FTC teams to exchange knowledge and outreach experiences.",
      "Structuring educational content that lowers the learning curve for newcomers.",
      "Fostering an encouraging digital hub rooted in curiosity and collaboration.",
    ],
    visualCaption: "Team Network · Education & Shared Knowledge",
    layout: "wide-right",
    lighting: {
      primaryGlow: "rgba(25, 92, 214, 0.38)",
      secondaryGlow: "rgba(49, 141, 255, 0.2)",
      spotlight: "rgba(49, 141, 255, 0.24)",
      borderGlow: "rgba(74, 152, 255, 0.62)",
      accentHex: "#6FB0FF",
      auraClass: "from-[#1A5FD4]/28 via-[#318DFF]/10 to-transparent",
      tagBorder: "border-[#318DFF]/35 bg-[#1B57B8]/15 text-[#BBD8FF]",
      labelColor: "text-[#6FB0FF]",
    },
  },
];

export const JOURNEY_CONTENT = {
  eyebrow: "MY JOURNEY",
  headline: "Every star has a story.",
  subtitle: "A journey of ideas, experiments, challenges and things yet to come.",
};

export const MILESTONES: MilestoneItem[] = [
  {
    id: "2023",
    year: "2023",
    title: "THE BEGINNING",
    description: "The first concept behind Hearless.",
    detail:
      "The first concept behind Hearless took shape — a personal starting point rooted in the belief that technology can make communication more open and human.",
    focusArea: "ORIGIN · ACCESSIBILITY",
    image: "/images/project-hearless.jpg",
    images: ["/images/project-hearless.jpg"],
    imageAlt: "Hearless concept visual representing the beginning of the idea",
    relatedProjects: ["Hearless"],
  },
  {
    id: "2025",
    year: "2025",
    title: "EXPLORING INNOVATION",
    description: "Developing programming, technology and entrepreneurial skills.",
    detail:
      "A chapter of exploration — developing programming, technology and entrepreneurial skills, and learning to turn curiosity into real, working ideas.",
    focusArea: "GROWTH · CRAFT",
    image: "/images/journey/journey-photo-5.jpg",
    images: ["/images/journey/journey-photo-5.jpg", "/images/beyond-desk.jpg"],
    imageAlt: "A personal moment from Nurdana's journey of exploration and growth",
    relatedProjects: ["FTC Robotics"],
  },
  {
    id: "2026",
    year: "2026",
    title: "BUILDING COMMUNITIES",
    description:
      "Growing FIRST INCLUSION, FIRST INSPIRES and developing Hearless.",
    detail:
      "Ideas became shared spaces — growing FIRST INCLUSION and FIRST INSPIRES while continuing to develop Hearless, with community at the center of the work.",
    focusArea: "COMMUNITY · IMPACT",
    image: "/images/journey/journey-photo-2.jpg",
    images: [
      "/images/journey/journey-photo-2.jpg",
      "/images/journey/journey-photo-3.jpg",
      "/images/project-inspires.jpg",
    ],
    imageAlt: "A personal photograph from Nurdana's community and project journey",
    relatedProjects: ["Hearless", "FIRST INCLUSION", "FIRST INSPIRES"],
  },
  {
    id: "nfac-incubator",
    year: "2026",
    title: "NFAC INCUBATOR ALUMNI",
    description:
      "Becoming part of the NFAC Incubator alumni community and developing startup-building skills.",
    detail:
      "An important milestone in my entrepreneurial journey. Becoming part of the NFAC Incubator alumni community and developing my understanding of startup building, innovation and turning ideas into real projects.",
    focusArea: "ENTREPRENEURSHIP / STARTUP DEVELOPMENT",
    image: "/images/journey/journey-nfac.jpg",
    images: ["/images/journey/journey-nfac.jpg"],
    imageAlt: "Nurdana at the NFAC Incubator",
    relatedProjects: ["Hearless"],
  },
  {
    id: "next",
    year: "NEXT",
    title: "WHAT COMES AFTER",
    description: "An open-ended future milestone.",
    detail:
      "The map is still being drawn. New ideas, new challenges, and new constellations waiting to take shape.",
    focusArea: "THE FUTURE",
    relatedProjects: [],
  },
];

export const BEYOND_CONTENT = {
  eyebrow: "BEYOND THE SCREEN",
  headline: "There's more to every story.",
  description:
    "Quiet moments behind the builds — notes, late-night prototypes, robotics tables, and the everyday curiosity that keeps every project human.",
  /** Replace any image path or fill placeholderNote frames with personal photos in public/images/ */
  items: [
    {
      id: "behind-scenes",
      label: "BEHIND THE SCENES",
      caption: "Grid sketches, calipers, and early hardware explorations.",
      image: "/images/beyond-desk.jpg",
      slot: "feature-tall",
    },
    {
      id: "robotics-experiences",
      label: "ROBOTICS EXPERIENCES",
      caption: "Carbon fiber linkages, machined brackets, and careful iteration.",
      image: "/images/beyond-workshop.jpg",
      slot: "wide-top",
    },
    {
      id: "personal-photos",
      label: "PERSONAL PHOTOGRAPHS",
      caption: "A personal moment from the journey, kept natural and unforced.",
      image: "/images/journey/journey-photo-3.jpg",
      slot: "square-mid",
    },
    {
      id: "travel-inspiration",
      label: "TRAVEL & INSPIRATION",
      caption: "Places and moments that leave room for new ideas.",
      image: "/images/journey/journey-photo-5.jpg",
      slot: "wide-bottom",
    },
    {
      id: "creative-interests",
      label: "CREATIVE INTERESTS",
      caption: "A quiet personal frame from my own visual archive.",
      image: "/images/journey/journey-photo-2.jpg",
      slot: "accent-vertical",
    },
  ] as BeyondItem[],
};

export const PHILOSOPHY_CONTENT = {
  eyebrow: "PERSONAL PHILOSOPHY",
  statement:
    "I don't want to just be part of the future. I want to help build it.",
  principles: [
    {
      number: "01",
      title: "INNOVATION",
      description: "Exploring what's possible.",
    },
    {
      number: "02",
      title: "ACCESSIBILITY",
      description: "Creating opportunities for everyone.",
    },
    {
      number: "03",
      title: "COMMUNITY",
      description: "Bringing people together through ideas.",
    },
  ] as PhilosophyPrinciple[],
};

export const CONTACT_CONTENT = {
  eyebrow: "CONTACT",
  headline: "Let's build something meaningful.",
  supporting:
    "I'm always open to connecting with innovators, creators, teams and people who believe in the power of ideas.",
};

/**
 * Configure your real links below.
 * Update `href`, `handle`, and remove `isPlaceholder` once finalized.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "email",
    label: "EMAIL",
    handle: "bimahanbet12nurdana@gmail.com",
    href: "mailto:bimahanbet12nurdana@gmail.com",
  },
  {
    id: "linkedin",
    label: "LINKEDIN",
    handle: "linkedin.com/in/nurdana-bimahanbet",
    href: "https://www.linkedin.com/in/nurdana-bimahanbet-74a39a3a6",
  },
  {
    id: "instagram",
    label: "INSTAGRAM",
    handle: "@heart.ndb",
    href: "https://www.instagram.com/heart.ndb",
  },
  {
    id: "github",
    label: "GITHUB",
    handle: "github.com/heardndb15",
    href: "https://github.com/heardndb15",
  },
  {
    id: "x",
    label: "X",
    handle: "@heart_ndb",
    href: "https://x.com/heart_ndb",
  },
];
