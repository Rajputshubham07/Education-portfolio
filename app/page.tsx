"use client";

import { useState } from "react";
import FrozenKeyboard from "@/components/FrozenKeyboard";
import SmoothScroll from "@/components/smooth-scroll";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/SectionNav";
import CopyEmail from "@/components/CopyEmail";
import SeasonPicker from "@/components/SeasonPicker";
import LanguagePicker from "@/components/LanguagePicker";
import ProjectModal, {
  type ProjectDetail,
} from "@/components/ProjectModal";
import { useLanguage } from "@/components/LanguageProvider";
import type { Lang } from "@/lib/i18n";

const EMAIL = "Shubhamsingh164573@gmail.com";

// Localised content lives in `{ es, en }` objects inside these arrays so the
// page can be a straightforward array.map() at render time. Tech names stay
// as plain strings (they're brand names, not localised).
type Localised = { es: string; en: string };

type Project = ProjectDetail & {
  align: "left" | "right";
  section: "project1" | "project2" | "project3" | "project4" | "project5";
};

const projects: Project[] = [
  {
    num: "01",
    name: {
      es: "SlapDash",
      en: "SlapDash",
    },
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Swift",
      "macOS API",
    ],
    desc: {
      es: "A fun macOS application that detects physical slaps on your MacBook display and screams back using audio feedback.",
      en: "A fun macOS application that detects physical slaps on your MacBook display and screams back using audio feedback.",
    },
    details: {
      es: "SlapDash is a quirky mac app designed for MacBook users. Built with Next.js for the landing page, it showcases features, an intuitive download interface, and demo videos. The app itself interacts with macOS sensors to detect sudden acceleration or light/vibration changes (slapping the laptop lid) and responds with customizable scream audio effects.",
      en: "SlapDash is a quirky mac app designed for MacBook users. Built with Next.js for the landing page, it showcases features, an intuitive download interface, and demo videos. The app itself interacts with macOS sensors to detect sudden acceleration or light/vibration changes (slapping the laptop lid) and responds with customizable scream audio effects.",
    },
    url: "https://slap-mac-fkkq.vercel.app/",
    media: [
      "/projects/slapdash/landing.png",
      "/projects/slapdash/download.png",
    ],
    highlights: ["nextdotjs", "tailwindcss", "react"],
    align: "left",
    section: "project1",
  },
  {
    num: "02",
    name: {
      es: "GramSevak AI",
      en: "GramSevak AI",
    },
    stack: [
      "React",
      "Vertex AI",
      "Python",
      "Google Cloud",
      "Tailwind CSS",
      "Netlify",
    ],
    desc: {
      es: "An AI-powered assistant designed for rural communities to provide agricultural advice, weather forecasting, and government scheme navigation.",
      en: "An AI-powered assistant designed for rural communities to provide agricultural advice, weather forecasting, and government scheme navigation.",
    },
    details: {
      es: "GramSevak AI uses Google Cloud's Vertex AI to assist farmers and rural citizens in navigating government schemes, diagnosing crop diseases, and obtaining real-time localized weather alerts. It bridges information gaps in rural areas through multi-lingual AI support.",
      en: "GramSevak AI uses Google Cloud's Vertex AI to assist farmers and rural citizens in navigating government schemes, diagnosing crop diseases, and obtaining real-time localized weather alerts. It bridges information gaps in rural areas through multi-lingual AI support.",
    },
    url: "https://gramsevak-ai.netlify.app",
    github: "https://github.com/Rajputshubham07/GRAMSEVAK-AI_VERTEX",
    media: [
      "/projects/gramsevak/mockup.png",
    ],
    highlights: ["react", "tailwindcss", "python"],
    align: "right",
    section: "project2",
  },
  {
    num: "03",
    name: {
      es: "Fizzi 3D Soda Website",
      en: "Fizzi 3D Soda Website",
    },
    stack: [
      "Next.js",
      "React",
      "Three.js",
      "GSAP",
      "Prismic CMS",
      "Tailwind CSS",
    ],
    desc: {
      es: "A premium, immersive 3D soda website featuring interactive floating cans, smooth scrolling, and custom particle physics animations.",
      en: "A premium, immersive 3D soda website featuring interactive floating cans, smooth scrolling, and custom particle physics animations.",
    },
    details: {
      es: "Fizzi is an interactive e-commerce and landing page experience built for prebiotic sodas. It uses React Three Fiber and GSAP to animate 3D soda can models dynamically as the user scrolls, creating a playful and deeply engaging storytelling experience. Prismic acts as the headless CMS.",
      en: "Fizzi is an interactive e-commerce and landing page experience built for prebiotic sodas. It uses React Three Fiber and GSAP to animate 3D soda can models dynamically as the user scrolls, creating a playful and deeply engaging storytelling experience. Prismic acts as the headless CMS.",
    },
    url: "https://fizzi-3d-soda-website.vercel.app/",
    github: "https://github.com/Rajputshubham07/fizzi-3d-soda-website",
    media: [
      "/projects/fizzi/landing.png",
      "/projects/fizzi/flavor.png",
      "/projects/fizzi/flavors.png",
    ],
    highlights: ["nextdotjs", "react", "tailwindcss"],
    align: "left",
    section: "project3",
  },
  {
    num: "04",
    name: {
      es: "GGSRDN Educational Portal",
      en: "GGSRDN Educational Portal",
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Android / Kotlin",
      "PWA",
    ],
    desc: {
      es: "A comprehensive Next.js web application and companion Android application for Gyan Ganga Senior Secondary Residential School, digitalizing school admissions, fees, and study portals.",
      en: "A comprehensive Next.js web application and companion Android application for Gyan Ganga Senior Secondary Residential School, digitalizing school admissions, fees, and study portals.",
    },
    details: {
      es: "GGSRDN digitalizes the core workflows of Gyan Ganga Senior Secondary Residential School. It provides online admissions with lead forms, interactive student study materials, class-wise fee structures, event tracking, and a companion Android application wrapper for seamless mobile-native access.",
      en: "GGSRDN digitalizes the core workflows of Gyan Ganga Senior Secondary Residential School. It provides online admissions with lead forms, interactive student study materials, class-wise fee structures, event tracking, and a companion Android application wrapper for seamless mobile-native access.",
    },
    url: "https://www.ggsrdn.com/",
    media: [
      "/projects/ggsrdn/mockup.png",
    ],
    highlights: ["nextdotjs", "react", "tailwindcss"],
    align: "right",
    section: "project4",
  },
  {
    num: "05",
    name: {
      es: "Maayodiya English Academy",
      en: "Maayodiya English Academy",
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "GTM / Pixel",
      "Vercel",
    ],
    desc: {
      es: "A premium website for an English speaking academy, featuring free demo class registrations, FAQ pages, and tracking configurations.",
      en: "A premium website for an English speaking academy, featuring free demo class registrations, FAQ pages, and tracking configurations.",
    },
    details: {
      es: "Maayodiya is a highly optimized landing page and course booking application built using Next.js and Tailwind CSS. It features custom validation lead forms, responsive trainer showcases, structured program modules, and integrated analytics (Google Tag Manager & Facebook Pixel) to capture and convert student leads.",
      en: "Maayodiya is a highly optimized landing page and course booking application built using Next.js and Tailwind CSS. It features custom validation lead forms, responsive trainer showcases, structured program modules, and integrated analytics (Google Tag Manager & Facebook Pixel) to capture and convert student leads.",
    },
    url: "https://www.maayodiya.online/",
    media: [
      "/projects/maayodiya/mockup.png",
    ],
    highlights: ["nextdotjs", "react", "tailwindcss"],
    align: "left",
    section: "project5",
  },
];

const experiences: Array<any> = [];

function pick<T>(loc: { es: T; en: T }, lang: Lang): T {
  return loc[lang];
}

// Hero name split per word so each can rise independently. Whitespace
// preserved as its own span so the line wraps naturally if needed.
function HeroWord({
  text,
  delay,
  className = "",
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  return (
    <span className={`hero-word ${className}`}>
      <span style={{ animationDelay: `${delay}ms` }}>{text}</span>
    </span>
  );
}

export default function Home() {
  const { t, lang } = useLanguage();
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <SmoothScroll>
      <div className="relative">
        {/* Persistent 3D scene — fullscreen behind content; events must reach it. */}
        <div className="fixed inset-0 z-0">
          <FrozenKeyboard />
        </div>

        {/* Header */}
        <header className="fixed top-0 inset-x-0 z-50 px-6 sm:px-10 md:px-14 py-5 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span
              data-cursor="hover"
              className="text-sm font-semibold tracking-tight text-ice-100"
            >
              Shubham Singh
            </span>
            <span className="status-pill hidden sm:inline-flex">
              {t("header.availability")}
            </span>
          </div>
          <div className="flex items-center gap-2 pointer-events-auto">
            <SeasonPicker />
            <a
              href="https://github.com/Txemalon/3d-portfolio"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="frost-btn !py-1.5 !px-3 !text-xs"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden>
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </header>

        <SectionNav />

        <main className="relative z-10 pointer-events-none">
          {/* Hero */}
          <section
            data-kb-section="hero"
            className="min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14"
          >
            <div className="mt-20">
              <p
                className="text-[11px] uppercase tracking-[0.3em] text-ice-300 mb-5 fade-in-up"
                style={{ ["--d" as string]: "0ms" }}
              >
                {t("hero.greeting")}
              </p>
              <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem] font-bold tracking-[-0.03em] text-ice-50 leading-[0.92] whitespace-nowrap">
                <HeroWord text="Shubham" delay={120} />
                <br />
                <HeroWord text="Singh" delay={260} className="text-ice-400" />
              </h1>
              <p
                className="mt-8 text-base sm:text-lg md:text-xl text-ice-200 max-w-xl leading-relaxed fade-in-up"
                style={{ ["--d" as string]: "520ms" }}
              >
                {t("hero.roleLine")}
                <br />
                {t("hero.tagline")}
              </p>

              {/* CTAs */}
              <div
                className="mt-10 flex flex-wrap items-center gap-3 pointer-events-auto fade-in-up"
                style={{ ["--d" as string]: "700ms" }}
              >
                <a
                  href={lang === "en" ? "/cv_en.pdf" : "/cv.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn frost-btn--primary"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
                    <path d="M14 3v5h5" />
                  </svg>
                  {t("hero.cv")}
                </a>
                <button
                  type="button"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-btn"
                  onClick={() =>
                    document
                      .querySelector<HTMLElement>(
                        '[data-kb-section="contact"]'
                      )
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  {t("hero.hire")}
                </button>
                <a
                  href="https://github.com/Rajputshubham07"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="GitHub"
                >
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 005.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/shubham-singh-1a235a394/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v14H.22V8zm7.4 0h4.37v1.92h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 6.99V22h-4.56v-6.59c0-1.57-.03-3.6-2.19-3.6-2.19 0-2.53 1.71-2.53 3.48V22H7.62V8z" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/919572861666?text=Hi%20Shubham%2C%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect%21"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  data-magnetic
                  className="frost-icon"
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d="M17.472 14.382c-.022-.007-.115-.05-.184-.1c-.08-.057-.123-.11-.144-.131-.02-.022-.057-.072-.187-.197-.13-.125-.262-.27-.37-.378-.067-.067-.115-.1-.137-.107-.021-.007-.06-.013-.115.029-.054.041-.237.28-.291.353-.054.073-.108.081-.137.067-.03-.014-.15-.05-.27-.12-.2-.116-.36-.263-.48-.4-.06-.068-.1-.13-.13-.17a.64.64 0 01-.06-.2c0-.063.023-.117.06-.157.038-.04.093-.11.137-.156.04-.042.062-.073.081-.11.02-.036.01-.072-.007-.107-.015-.035-.125-.3-.171-.41-.044-.112-.088-.097-.12-.097h-.103a.214.214 0 00-.154.067c-.053.056-.201.196-.201.478 0 .282.205.555.234.593.029.039.404.618.98 1.058.468.358.855.448 1.155.474.3.026.574.012.79-.02.241-.036.573-.234.654-.46a.82.82 0 00.06-.46c-.02-.03-.1-.05-.144-.07zM12 2C6.48 2 2 6.48 2 12c0 2.17.69 4.19 1.86 5.86L2.5 21.5l3.75-1.23C7.88 21.36 9.87 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.84 0-3.55-.53-5-1.45l-.36-.21-2.23.73.74-2.18-.23-.37A7.93 7.93 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Animated scroll indicator at bottom */}
            <div
              className="mt-auto flex items-center gap-3 fade-in-up"
              style={{ ["--d" as string]: "900ms" }}
            >
              <span className="scroll-indicator">
                <span>{t("hero.scroll")}</span>
                <span className="scroll-indicator__rail" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.25em] text-ice-400 hidden sm:inline">
                {t("hero.keysHint")}
              </span>
            </div>
          </section>

          {/* Stack */}
          <section
            data-kb-section="stack"
            className="relative min-h-[200vh] p-6 sm:p-10 md:p-14"
          >
            <div className="relative h-[150vh]">
              <div className="sticky top-24 sm:top-28 text-center">
                <Reveal>
                  <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-[-0.03em] text-ice-50 leading-[0.95]">
                    {t("stack.title")}
                  </h2>
                </Reveal>
                <Reveal delay={120}>
                  <p className="mt-3 text-sm sm:text-base text-ice-400">
                    {t("stack.hint")}
                  </p>
                </Reveal>
              </div>
            </div>
          </section>



          {/* Projects */}
          {projects.map((p) => (
            <section
              key={p.num}
              data-kb-section={p.section}
              data-kb-highlights={(p.highlights ?? []).join(",")}
              className="relative min-h-screen flex items-center p-6 sm:p-10 md:p-14 overflow-hidden"
            >
              <span
                aria-hidden
                className={`watermark top-1/2 -translate-y-1/2 ${
                  p.align === "left" ? "right-[-2vw]" : "left-[-2vw]"
                }`}
              >
                {p.num}
              </span>

              <div
                className={
                  p.align === "left"
                    ? "max-w-xl relative"
                    : // Right-aligned cards get extra right padding on md+ so
                      // the action buttons ("Ver más") don't sit under the
                      // fixed SectionNav dots on the right edge.
                      "max-w-xl ml-auto text-right relative md:mr-16 lg:mr-24"
                }
              >
                <Reveal>
                  <p className="font-mono text-sm text-ice-400 mb-3">
                    {p.num} · {t("projects.kicker")}
                  </p>
                </Reveal>
                <Reveal delay={80}>
                  <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-ice-50 leading-[1.05] mb-4">
                    {pick(p.name, lang)}
                  </h2>
                </Reveal>
                {p.badge ? (
                  <Reveal delay={140}>
                    <span className="inline-block text-[10px] uppercase tracking-widest text-ice-300 border border-ice-700 rounded-full px-2 py-0.5 mb-4">
                      {pick(p.badge, lang)}
                    </span>
                  </Reveal>
                ) : null}
                <Reveal delay={180}>
                  <p className="text-base sm:text-lg text-ice-200 leading-relaxed mb-6">
                    {pick(p.desc, lang)}
                  </p>
                </Reveal>
                <Reveal delay={260}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex flex-wrap gap-1.5 justify-end pointer-events-auto mb-5"
                        : "flex flex-wrap gap-1.5 pointer-events-auto mb-5"
                    }
                  >
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        data-cursor="hover"
                        className="frost-chip"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={320}>
                  <div
                    className={
                      p.align === "right"
                        ? "flex justify-end pointer-events-auto"
                        : "flex pointer-events-auto"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(p)}
                      data-cursor="hover"
                      data-magnetic
                      className="frost-btn"
                    >
                      {t("projects.viewMore")}
                      <svg
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </Reveal>
              </div>
            </section>
          ))}

          {/* Contact — copy pinned to the left so the (large, hero-posed)
              keyboard on the right has room to bob its random keys. */}
          <section
            data-kb-section="contact"
            className="relative min-h-screen flex flex-col justify-center p-6 sm:p-10 md:p-14 overflow-hidden"
          >
            <div className="max-w-xl relative">
              <Reveal>
                <p className="font-mono text-sm text-ice-400 mb-3">
                  {t("contact.kicker")}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ice-50 mb-6">
                  {t("contact.title")}
                </h2>
              </Reveal>
              <Reveal delay={160}>
                <p className="text-ice-200 mb-8">{t("contact.body")}</p>
              </Reveal>
              <Reveal delay={200}>
                <form
                  action="https://api.web3forms.com/submit"
                  method="POST"
                  className="mt-2 mb-8 p-6 rounded-2xl border border-ink-3 bg-ink-1/40 backdrop-blur-md space-y-4 pointer-events-auto shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                >
                  <input
                    type="hidden"
                    name="access_key"
                    value="67501ee1-c86c-4ff0-9769-fea8f6d37f17"
                  />
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-ice-300 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 rounded-lg border border-ink-3 bg-ink-2/65 text-ice-50 placeholder-ice-500/50 text-sm focus:outline-none focus:ring-2 focus:ring-ice-400 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-ice-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="name@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-ink-3 bg-ink-2/65 text-ice-50 placeholder-ice-500/50 text-sm focus:outline-none focus:ring-2 focus:ring-ice-400 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-ice-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-2.5 rounded-lg border border-ink-3 bg-ink-2/65 text-ice-50 placeholder-ice-500/50 text-sm focus:outline-none focus:ring-2 focus:ring-ice-400 transition-all resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="frost-btn frost-btn--primary w-full justify-center !py-3 font-semibold"
                  >
                    Submit Form
                  </button>
                </form>
              </Reveal>
              <Reveal delay={240}>
                <div className="flex flex-wrap gap-3 pointer-events-auto">
                  <CopyEmail
                    email={EMAIL}
                    className="frost-btn frost-btn--primary"
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                    {t("contact.copyEmail")}
                  </CopyEmail>
                  <a
                    href={`mailto:${EMAIL}`}
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.openMail")}
                  </a>
                  <a
                    href="https://github.com/Rajputshubham07"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.github")}
                  </a>
                  <a
                    href="https://www.linkedin.com/in/shubham-singh-1a235a394/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    {t("contact.linkedin")}
                  </a>
                  <a
                    href="https://wa.me/919572861666?text=Hi%20Shubham%2C%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect%21"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="hover"
                    className="frost-btn"
                  >
                    WhatsApp
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={320}>
              <p className="mt-14 text-[11px] uppercase tracking-[0.25em] text-ice-400">
                {t("contact.footer")}
              </p>
            </Reveal>
          </section>
        </main>

        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </SmoothScroll>
  );
}
