/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — edit this file to change copy, links and images.
 *  Projects live in Supabase (or lib/seed/projects.ts as fallback).
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Shivendra Nigam",
  firstName: "Shivendra",
  lastName: "Nigam",
  handle: "@shivintheloop",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "work.shivendranigam@gmail.com",
  location: "India",
  timezone: "Asia/Kolkata",
  tzLabel: "IST",

  // Shown in hero bottom-left
  roles: ["Web Developer", "Product Engineer", "UI & Motion"],

  description:
    "Independent web developer building fast, motion-rich websites and data products — from first sketch to live deploy.",

  /**
   * Optional photos / illustrations. Drop files in /public/images and set the path.
   * Leave as null to use the built-in generated visuals.
   *  - heroPortrait: PNG with transparent background works best (sits in front of your name)
   *  - aboutImage:   any portrait / workspace photo
   */
  heroPortrait: null as string | null, // e.g. "/images/portrait.png"
  aboutImage: null as string | null, // e.g. "/images/about.jpg"

  socials: [
    { label: "Instagram", href: "https://instagram.com/shivintheloop" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ],

  preloaderGreetings: [
    "नमस्ते",
    "Hello",
    "Hola",
    "Bonjour",
    "வணக்கம்",
    "Ciao",
    "Hallo",
    "こんにちは",
    "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
    "Olá",
    "안녕하세요",
    "स्वागत है",
  ],

  about: {
    label: "About me",
    lead: ["I’d rather let the", "work", "do the talking."],
    body:
      "I design and build web products end to end — fintech dashboards, brand sites, data tools and the backends behind them. Clean code, sharp interfaces, motion that means something. One rule: craft over shortcuts, always.",
    tags: ["Design", "Frontend", "Backend", "Deploy"],
    stack: ["Next.js", "React", "TypeScript", "Node / Express", "Supabase", "PostgreSQL", "Tailwind", "GSAP", "Docker", "GCP / Vercel"],
  },

  gallery: {
    label: "Archive",
    title: ["The Build", "Archive"],
    subtitle: "Platforms, websites and design systems — designed, coded and shipped end to end.",
    categories: [
      {
        key: "platform",
        name: ["Fintech & Data", "Platforms"],
        heading: "Data that reads like a story",
        text: "Research platforms, fund analytics and dashboards — live data pipelines, charts and comparison tools that make complex numbers simple.",
      },
      {
        key: "website",
        name: ["Websites &", "Landing Pages"],
        heading: "Sites that work while you sleep",
        text: "Fast, responsive, SEO-ready sites with motion that guides the eye — built to turn visitors into enquiries.",
      },
      {
        key: "design",
        name: ["Reports, Email &", "Design Systems"],
        heading: "Systems, not one-offs",
        text: "Reusable templates, HTML newsletters and brand systems that keep every touchpoint consistent.",
      },
    ],
  },

  process: {
    label: "The process",
    title: ["How Ideas Become", "Products"],
    subtitle: "A clear, five-step way of working — so you always know what happens next.",
    steps: [
      {
        key: "discover",
        title: "Discover",
        kicker: "Week 0 — Clarity first",
        text: "We pin down goals, audience and what success looks like. I map pages, data and features before a single pixel is drawn.",
        points: ["Goals & audience", "Sitemap & features", "Scope + timeline"],
      },
      {
        key: "design",
        title: "Design",
        kicker: "Look, feel & motion",
        text: "Wireframes become high-fidelity screens with a real design system — type, colour, spacing and motion studies you can click through.",
        points: ["Wireframes", "UI design system", "Motion prototypes"],
      },
      {
        key: "build",
        title: "Build",
        kicker: "Typed, tested, fast",
        text: "Next.js on the front, Node / Supabase on the back. Clean components, typed APIs and performance budgets from day one.",
        points: ["Next.js + TypeScript", "APIs & database", "CMS / admin"],
      },
      {
        key: "launch",
        title: "Launch",
        kicker: "Ship it properly",
        text: "Deployment on Vercel or cloud VMs, domains, analytics, SEO and a final QA pass across devices and browsers.",
        points: ["Deploy & domains", "SEO + analytics", "Cross-device QA"],
      },
      {
        key: "evolve",
        title: "Evolve",
        kicker: "Grow with data",
        text: "After launch we iterate with real numbers — new features, speed work and support as your product grows.",
        points: ["Iterations", "Speed & SEO tuning", "Ongoing support"],
      },
    ],
  },

  contact: {
    label: "Book time",
    title: ["Let’s Build Something", "Remarkable Together"],
    subtitle: "Send an inquiry and let’s talk scope, timeline and stack.",
    projectTypes: ["Website", "Web App", "Dashboard", "E-commerce", "Landing Page", "Other"],
    budgets: ["Under ₹50k", "₹50k – ₹1.5L", "₹1.5L – ₹4L", "₹4L+", "Let’s discuss"],
  },

  footer: {
    title: ["Let’s build", "what’s next."],
    blurb: "Independent developer crafting fast, motion-rich web products.",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Archive", href: "#archive" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];
