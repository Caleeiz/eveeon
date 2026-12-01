"use client";

import Image from "next/image";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Ferrofluid from "@/components/Ferrofluid";
import MetallicText from "@/components/MetallicText";

import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiPhp,
  SiOpenjdk,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiVite,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiLaravel,
  SiFirebase,
  SiMongodb,
  SiMysql,
  SiSqlite,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiFigma,
  SiFramer,
  SiKrita,
  SiGit,
  SiGithub,
  SiPostman,
  SiNotion,
  SiThreedotjs,
  SiPlotly,
  SiVercel,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

/* =========================================================
   CUSTOM BADGES
========================================================= */

const MatplotlibBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`font-bold ${className}`}
    style={{ fontFamily: "Arial, sans-serif" }}
  >
    M
  </span>
);

const AffinityBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`font-bold ${className}`}
    style={{ fontFamily: "Arial, sans-serif" }}
  >
    A
  </span>
);

const CanvaBadge = ({ className = "" }: { className?: string }) => (
  <span
    className={`font-bold ${className}`}
    style={{ fontFamily: "Arial, sans-serif" }}
  >
    C
  </span>
);

/* =========================================================
   TECHNICAL SKILLS
========================================================= */

const technicalSkills = [
  {
    number: "01",
    category: "Languages",
    description:
      "The programming languages I use across web development, software, and data-driven work.",
    skills: [
      {
        name: "JavaScript",
        description: "Web Development",
        icon: SiJavascript,
        color: "#F7DF1E",
      },
      {
        name: "TypeScript",
        description: "Typed JavaScript",
        icon: SiTypescript,
        color: "#3178C6",
      },
      {
        name: "Python",
        description: "Data & Development",
        icon: SiPython,
        color: "#003BFF",
      },
      {
        name: "PHP",
        description: "Web Development",
        icon: SiPhp,
        color: "#777BB4",
      },
      {
        name: "Java",
        description: "Application Development",
        icon: SiOpenjdk,
        color: "#ED8B00",
      },
      {
        name: "C++",
        description: "Programming",
        icon: SiCplusplus,
        color: "#00599C",
      },
    ],
  },

  {
    number: "02",
    category: "Frontend Development",
    description:
      "Building responsive, interactive interfaces and modern web applications.",
    skills: [
      {
        name: "React",
        description: "UI Library",
        icon: SiReact,
        color: "#61DAFB",
      },
      {
        name: "Next.js",
        description: "React Framework",
        icon: SiNextdotjs,
        color: "#FFFFFF",
      },
      {
        name: "Vite.js",
        description: "Build Tool",
        icon: SiVite,
        color: "#646CFF",
      },
      {
        name: "Tailwind CSS",
        description: "CSS Framework",
        icon: SiTailwindcss,
        color: "#06B6D4",
      },
      {
        name: "Three.js",
        description: "3D Library",
        icon: SiThreedotjs,
        color: "#0029C4",
      },
    ],
  },

  {
    number: "03",
    category: "Backend & Databases",
    description:
      "Developing APIs, application logic, server-side systems, and data storage.",
    skills: [
      {
        name: "Node.js",
        description: "Runtime",
        icon: SiNodedotjs,
        color: "#5FA04E",
      },
      {
        name: "Express.js",
        description: "Backend Framework",
        icon: SiExpress,
        color: "#404040",
      },
      {
        name: "Laravel",
        description: "PHP Framework",
        icon: SiLaravel,
        color: "#FF2D20",
      },
      {
        name: "Firebase",
        description: "Backend Platform",
        icon: SiFirebase,
        color: "#FFCA28",
      },
      {
        name: "MongoDB",
        description: "NoSQL Database",
        icon: SiMongodb,
        color: "#47A248",
      },
      {
        name: "MySQL",
        description: "SQL Database",
        icon: SiMysql,
        color: "#4479A1",
      },
      {
        name: "SQLite",
        description: "SQL Database",
        icon: SiSqlite,
        color: "#003B57",
      },
    ],
  },

  {
    number: "04",
    category: "Data & Machine Learning",
    description:
      "Working with data analysis, visualization, and introductory machine learning workflows.",
    skills: [
      {
        name: "Pandas",
        description: "Data Analysis",
        icon: SiPandas,
        color: "#FAA18F",
      },
      {
        name: "NumPy",
        description: "Numerical Computing",
        icon: SiNumpy,
        color: "#4D77CF",
      },
      {
        name: "Scikit-learn",
        description: "Machine Learning",
        icon: SiScikitlearn,
        color: "#F7931E",
      },
      {
        name: "Matplotlib",
        description: "Data Visualization",
        icon: MatplotlibBadge,
        color: "#11557C",
      },
      {
        name: "Plotly",
        description: "Interactive Data Visualization",
        icon: SiPlotly,
        color: "#700642",
      },
    ],
  },

  {
    number: "05",
    category: "Design & Creative",
    description:
      "Designing interfaces, prototypes, illustrations, and visual assets for digital experiences.",
    skills: [
      {
        name: "Figma",
        description: "Interface Design",
        icon: SiFigma,
        color: "#ff3737",
      },
      {
        name: "Canva",
        description: "Visual Design",
        icon: CanvaBadge,
        color: "#7D2AE7",
      },
      {
        name: "Krita",
        description: "Digital Illustration",
        icon: SiKrita,
        color: "#FE30FE",
      },
      {
        name: "Affinity",
        description: "Creative Suite",
        icon: AffinityBadge,
        color: "#A7F175",
      },
    ],
  },

  {
    number: "06",
    category: "Development Tools",
    description:
      "The tools I use to write, test, manage, document, and collaborate on projects.",
    skills: [
      {
        name: "VS Code",
        description: "Primary Editor",
        icon: VscVscode,
        color: "#007ACC",
      },
      {
        name: "Git",
        description: "Version Control",
        icon: SiGit,
        color: "#F05032",
      },
      {
        name: "GitHub",
        description: "Code Hosting",
        icon: SiGithub,
        color: "#FF5C38",
      },
      {
        name: "Postman",
        description: "API Testing",
        icon: SiPostman,
        color: "#FF6C37",
      },
      {
        name: "Vercel",
        description: "Deployment",
        icon: SiVercel,
        color: "#959EA3",
      },
      {
        name: "Notion",
        description: "Documentation",
        icon: SiNotion,
        color: "#474747",
      },
    ],
  },
];

/* =========================================================
   CERTIFICATIONS
========================================================= */

const certifications = [
  {
    title: "IBM Cybersecurity Fundamentals",
    organization: "IBM",
    date: "MAR 21, 2026",
  },
  {
    title: "Cisco Introduction to Cybersecurity",
    organization: "Cisco",
    date: "MAR 21, 2026",
  },
];

/* =========================================================
   PAGE
========================================================= */

export default function AboutMePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#07090b] text-[#f5f5f5]">
      <SiteHeader />

      <main className="relative overflow-hidden bg-[#07090b]">
        {/* =====================================================
            FERROFLUID BACKGROUND
        ====================================================== */}

        <div className="ferrofluid-background pointer-events-none fixed inset-0 z-0 opacity-[0.25]">
          <Ferrofluid />
        </div>

        <div className="pointer-events-none fixed inset-0 z-1 bg-[#07090b]/40" />

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="relative z-10 flex h-svh min-h-162.5 w-full items-center justify-center overflow-hidden px-4 pt-20 sm:px-6 lg:px-8 2xl:px-12">
          <div className="mx-auto w-full max-w-[1600px] text-center">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#a7adb3]">
              Self Introduction
            </p>

            {/* DO NOT CHANGE THIS */}

            <div className="mx-auto h-[clamp(12rem,20vw,26rem)] w-full max-w-[1900px] overflow-visible">
              <MetallicText
                text="ABOUT ME"
                className="h-full w-full scale-[0.80]"
              />
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-sm leading-7 text-[#777d83]">
              A little look into the person behind the interfaces, experiments,
              and digital experiences.
            </p>
          </div>
        </section>

        {/* =====================================================
            ABOUT INTRO
        ====================================================== */}

        <section className="relative z-10 mx-auto max-w-362.5 px-4 pb-32 sm:px-6 lg:px-10 2xl:px-16">
          <div className="grid items-center gap-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            {/* PHOTO */}

            <div className="relative mx-auto w-full max-w-97.5">
              <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#39eaff]/10 blur-[80px]" />

              <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[#a76bff]/10 blur-[90px]" />

              <div className="absolute -inset-3 rounded-[2rem] border border-white/8 bg-white/2 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl" />

              <div className="relative overflow-hidden rounded-[1.7rem] border border-white/8 bg-[#0c1014]">
                <Image
                  src="/Images/vhi pic 2.jpg"
                  alt="Vhi"
                  width={700}
                  height={900}
                  priority
                  className="h-auto w-full object-cover"
                />

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#07090b]/40 via-transparent to-white/3" />
              </div>

              <div className="absolute -bottom-5 left-6 rounded-full border border-white/10 bg-[#0b0f13]/80 px-4 py-2 text-[9px] uppercase tracking-[0.25em] text-[#a7adb3] shadow-xl backdrop-blur-xl">
                Vhi · 2026
              </div>
            </div>

            {/* INTRO TEXT */}

            <div className="lg:pl-2">
              <p className="mb-5 text-[9px] uppercase tracking-[0.3em] text-[#666d74]">
                01 / About
              </p>

              <h2 className="text-[clamp(3rem,6vw,6rem)] font-medium leading-[0.95] tracking-[-0.065em] text-[#f5f5f5]">
                Nice to meet you. <br />
                I&apos;m{" "}
                <span className="bg-linear-to-r from-[#bfe3ff] via-[#a76bff] to-[#7fe7a5] bg-clip-text text-transparent">
                  Vhi.
                </span>
              </h2>

              <div className="mt-8 max-w-2xl space-y-5 text-[clamp(1rem,1.5vw,1.3rem)] leading-8 text-[#a9b0b6]">
                <p>
                  I am a fullstack developer with a passion for creating clear,
                  modern, and user-friendly digital experiences.
                </p>

                <p>
                  I enjoy bringing together technology, design, and storytelling
                  to create digital products that feel both purposeful and
                  memorable.
                </p>

                <p>
                  My work explores the space between functional systems and
                  expressive interfaces, always looking for ways to make
                  complexity feel simple.
                </p>
              </div>

              {/* CONTACT */}
            </div>
          </div>
        </section>

        {/* =====================================================
            TECHNICAL SKILLS
        ====================================================== */}

        <section className="relative z-10 bg-transparent">
          <div className="mx-auto max-w-[100rem] px-4 py-32 sm:px-6 lg:px-10 2xl:px-16">
            {/* SECTION HEADER */}

            <div className="mb-28 max-w-4xl">
              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-white/20" />

                <p className="text-[9px] uppercase tracking-[0.3em] text-[#666d74]">
                  02 / Skillset
                </p>
              </div>

              <h2 className="mt-6 text-[clamp(3rem,6vw,6rem)] font-medium leading-[0.92] tracking-[-0.06em]">
                The tools
                <br />
                <span className="bg-linear-to-r from-[#bfe3ff] via-[#a76bff] to-[#7fe7a5] bg-clip-text text-transparent">
                  behind the work.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-sm leading-7 text-[#777d83]">
                A growing toolkit shaped around development, design, data, and
                experimentation — built through projects, coursework, and
                continuous learning.
              </p>
            </div>

            {/* =================================================
                INDIVIDUAL SKILL SECTIONS
            ================================================== */}

            <div className="space-y-40">
              {technicalSkills.map((group) => (
                <section
                  key={group.category}
                  className="grid gap-14 lg:grid-cols-[0.85fr_1.7fr] lg:gap-16 xl:grid-cols-[0.8fr_1.8fr]"
                >
                  {/* =================================================
                      LEFT — CATEGORY
                  ================================================== */}

                  <div className="lg:pt-5">
                    <div className="flex items-center gap-4">
                      <span className="h-px w-10 bg-white/20" />

                      <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#555c63]">
                        {group.number} / {group.category}
                      </span>
                    </div>

                    <h3 className="mt-8 text-[clamp(2.5rem,4vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.055em] text-[#f5f5f5]">
                      {group.category}
                    </h3>

                    <p className="mt-7 max-w-md text-sm leading-7 text-[#777d83]">
                      {group.description}
                    </p>
                  </div>

                  {/* =================================================
                      RIGHT — TECHNOLOGY CARDS
                  ================================================== */}

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                    {group.skills.map((skill) => {
                      const Icon = skill.icon;

                      return (
                        <div
                          key={skill.name}
                          className="group relative flex min-h-47.5 cursor-default flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/1.5 px-5 py-7 text-center transition-all duration-500 ease-out hover:-translate-y-2 hover:border-white/20 hover:bg-white/[0.035] hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
                          style={
                            {
                              "--brand-color": skill.color,
                            } as React.CSSProperties
                          }
                        >
                          {/* =================================================
                              BACKGROUND BRAND GLOW
                          ================================================== */}

                          <div
                            className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-[55px] transition-all duration-700 group-hover:opacity-25 group-hover:scale-125"
                            style={{
                              backgroundColor: skill.color,
                            }}
                          />

                          {/* =================================================
                              TOP LIGHT
                          ================================================== */}

                          <div
                            className="pointer-events-none absolute left-1/2 top-0 h-px w-0 -translate-x-1/2 opacity-0 transition-all duration-500 group-hover:w-2/3 group-hover:opacity-70"
                            style={{
                              backgroundColor: skill.color,
                              boxShadow: `0 0 18px ${skill.color}`,
                            }}
                          />

                          {/* =================================================
                              ICON CONTAINER
                          ================================================== */}

                          <div className="relative flex h-14 w-14 items-center justify-center rounded-[1rem] border border-white/10 bg-[#111418] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:border-(--brand-color) group-hover:bg-[#15191d] group-hover:shadow-[0_0_25px_color-mix(in_srgb,var(--brand-color),transparent_65%)]">
                            <Icon
                              className="h-7 w-7 opacity-70 grayscale-[0.35] transition-all duration-500 ease-out group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0"
                              style={{
                                color: skill.color,
                              }}
                            />
                          </div>

                          {/* =================================================
                              NAME
                          ================================================== */}

                          <h4 className="relative mt-6 text-sm font-semibold tracking-[-0.02em] text-[#d9dde1] transition-colors duration-300 group-hover:text-white">
                            {skill.name}
                          </h4>

                          {/* =================================================
                              DESCRIPTION
                          ================================================== */}

                          <p className="relative mt-2 text-[10px] leading-4 text-[#666d74] transition-colors duration-300 group-hover:text-[#9da5ad]">
                            {skill.description}
                          </p>

                          {/* =================================================
                              BOTTOM BRAND LINE
                          ================================================== */}

                          <div
                            className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 opacity-0 transition-all duration-500 group-hover:w-1/2 group-hover:opacity-60"
                            style={{
                              backgroundColor: skill.color,
                              boxShadow: `0 0 14px ${skill.color}`,
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>

            {/* =================================================
                CERTIFICATIONS
            ================================================== */}

            <div className="mt-40">
              <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="flex items-center gap-4">
                    <span className="h-px w-10 bg-white/20" />
                  </div>

                  <h3 className="mt-5 text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl">
                    Certifications
                  </h3>
                </div>
                <p className="max-w-sm text-xs leading-6 text-[#666d74]">
                  Continuing to expand my knowledge beyond development and
                  explore the systems behind modern technology.
                </p>
              </div>

              {/* CERTIFICATION GRID */}
              <div className="grid gap-5 md:grid-cols-2">
                {certifications.map((certification, index) => (
                  <div
                    key={certification.title}
                    className="group relative overflow-hidden rounded-[1.5rem] border border-white/8 bg-white/1.5 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-white/16 hover:bg-white/[0.035] hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
                  >
                    {/* Subtle hover glow */}
                    <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#39eaff]/5 blur-[70px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Secondary purple glow */}
                    <div className="pointer-events-none absolute -bottom-24 -left-20 h-40 w-40 rounded-full bg-[#a76bff]/4 blur-[70px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Top information */}
                    <div className="relative flex items-center justify-between">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/8 bg-white/2.5 font-mono text-[9px] text-[#666d74] transition-all duration-500 group-hover:border-white/16 group-hover:bg-white/5 group-hover:text-[#bfe3ff]">
                        0{index + 1}
                      </div>

                      <span className="text-[9px] uppercase tracking-[0.2em] text-[#555c63] transition-colors duration-300 group-hover:text-[#858d95]">
                        {certification.date}
                      </span>
                    </div>

                    {/* Certification content */}
                    <div className="relative mt-12">
                      <h4 className="max-w-md text-xl font-medium tracking-tight text-[#f5f5f5] transition-all duration-500 group-hover:translate-x-1">
                        {certification.title}
                      </h4>

                      <p className="mt-2 text-sm text-[#666d74] transition-colors duration-300 group-hover:text-[#90989f]">
                        {certification.organization}
                      </p>
                    </div>

                    {/* Bottom accent */}
                    <div className="relative mt-10 flex items-center justify-between">
                      <div className="h-px flex-1 bg-white/6 transition-all duration-500 group-hover:bg-white/[0.14]" />

                      <span className="ml-4 text-[8px] uppercase tracking-[0.25em] text-[#4f565d] opacity-0 translate-x-2 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
                        Verified
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
