"use client";

import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import MetallicText from "@/components/MetallicText";
import SiteFooter from "@/components/SiteFooter";
import Ferrofluid from "@/components/Ferrofluid";

const projects = [
  {
    number: "01",
    title: "Seqily",
    category: "Webtoon Rating Platform",
    description:
      "Seqily is a web-based platform that serves as a centralized catalog where users can browse Manhwa, Manhua, and Webcomics, search for titles, leave reviews, rate series, and save favorites.",
    highlights: [
      "Rating and review system",
      "User-friendly interface",
      "Responsive product system",
    ],
    techStack: ["React.js","Next.js", "PostgreSQL", "PrismaORM", "Tailwind CSS"],
    image: "/Images/SEQILY PREVIEW.png",
    github: "https://github.com/yourusername/seqily",
    website: "https://seqily.com",
  },

  {
    number: "02",
    title: "Fortress of Hale",
    category: "Tower Defense Game",
    description:
      "A classic tower defense games where players must strategically place defensive units, represented as medics, to intercept and eliminate enemies, in this case germs, who each have unique weaknesses and behaviours.",
    highlights: [
      "Interactive storytelling for ages ranging to 13+",
      "Designed for educational purposes on the awareness of microplastic pollution",
      "Great Art style and sound design to enhance the gaming experience",
    ],
    techStack: ["C#","Unity"],
    image: "/Images/FORTRESS OF HALE PREVIEW.png",
    github: "https://github.com/Miiihawk/Fortress-Of-Hale-TD",
    website: "#",
  },

  {
    number: "03",
    title: "Meraki",
    category: "Freelancer Commissioning Platform",
    description:
      "Meraki is a commissioning service website that is designed to empower freelancers and be able to connect them with different clients across the world. It combines commission management tools and a social media platform.",
    highlights: [
      "All-in-one commission management (no need for Google Forms, Sheets, etc.)",
      "Social media-style posting for WIPs, showcases, and updates",
      "Discover new artists through built-in recommendations and algorithm features",
    ],
    techStack: ["MongoDB", "Express.js", "React,js", "Node.js"],
    image: "/Images/MERAKI PREVIEW.png",
    github: "https://github.com/Lowiesus/Meraki-Website",
    website: "#",
  },

  {
    number: "04",
    title: "Vivide",
    category: "Fashion Social Media Platform",
    description:
      "Vividé is a digital platform designed to promote intentional, mindful, and sustainable self-expression within the fashion and beauty industry.",
    highlights: [
      "Sustainable fashion discovery and inspiration through user-generated content",
      "Post tutorials, tips, guides, and reviews on fashion and beauty",
      "Promotes sustainable fashion through upcycling and thrift-style content.",
    ],
    techStack: ["MongoDB", "Express.js", "React,js", "Node.js"],
    image: "/Images/VIVIDE PREVIEW.png",
    github: "https://github.com/Miiihawk/Vivide",
    website: "https://software-testing-finals-xvio-lilac.vercel.app/",
  },

  {
    number: "05",
    title: "Glowlab",
    category: "Skincare Product E-commerce Platform",
    description:
      "The Glowlab system aims to provide a convenient and organized online platform for purchasing skincare products. It offers a user-friendly interface that allows customers to browse products and make purchases with ease.",
    highlights: [
      "User-friendly interface for easy browsing and purchasing",
      "Comprehensive product information and reviews for informed decision-making",
      "Secure payment options and order tracking for a seamless shopping experience",
    ],
    techStack: ["JavaScript", "MySQL", "PHP"],
    image: "/Images/GLOWLAB PREVIEW.png",
    github: "https://github.com/MiyakoSaki/Caberte-Gulapa-EDM-Final-Project",
    website: "#",
  },



];

export default function MyWorksPage() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);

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

        {/* Dark overlay over ferrofluid */}
        <div className="pointer-events-none fixed inset-0 z-1 bg-[#07090b]/40" />

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-[1600px] items-center px-4 pt-20 sm:px-6 lg:px-8 2xl:px-12">
          <div className="w-full text-center">
            {/* Small heading */}
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#a7adb3]">
              Selected projects
            </p>

            {/* Main heading */}
            <div className="mx-auto h-[clamp(12rem,20vw,26rem)] w-full max-w-[1900px] overflow-visible">
              <MetallicText
                text="MY WORKS"
                className="h-full w-full scale-[0.80]"
              />
            </div>

            {/* Description */}
            <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-[#777d83]">
              A collection of digital products, interfaces, and experiences that
              were designed and developed.
            </p>
          </div>
        </section>

        {/* =====================================================
            PROJECT GALLERY
        ====================================================== */}

        <section className="relative z-10 mx-auto max-w-[1600px] px-4 pb-40 sm:px-6 lg:px-8 2xl:px-12">
          {/* Gallery heading */}
          <div className="mb-14 flex items-end justify-between pb-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#777d83]">
                Portfolio
              </p>

              <p className="mt-2 text-sm text-[#a7adb3]">
                {projects.length.toString().padStart(2, "0")} selected works
              </p>
            </div>

            <p className="hidden text-[10px] uppercase tracking-[0.25em] text-[#555b61] md:block">
              Click a project to explore
            </p>
          </div>

          {/* =====================================================
              PROJECT GRID
          ====================================================== */}

          <div className="grid gap-x-6 gap-y-16 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                {/* Project image */}
                <div className="relative aspect-16/10 overflow-hidden border border-white/10 bg-[#080b0d]">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="absolute inset-0 h-full w-full object-cover opacity-80 grayscale-15 transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                  />

                  {/* Dark gradient */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/30 to-black/10" />

                  {/* Project number */}
                  <span className="absolute left-5 top-5 text-[10px] tracking-[0.25em] text-white/70">
                    {project.number}
                  </span>

                  {/* Open button */}
                  <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/30 text-sm text-white backdrop-blur-md transition-all duration-300 group-hover:border-white/40 group-hover:bg-white group-hover:text-black">
                    ↗
                  </span>

                  {/* Project title */}
                  <div className="absolute inset-x-0 bottom-0 p-6 pt-28 md:p-8 md:pt-32">
                    <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-white/60">
                      {project.category}
                    </p>

                    <h2 className="work-project-title-overlay text-4xl font-normal tracking-tighter text-white md:text-5xl">
                      {project.title}
                    </h2>
                  </div>
                </div>

                {/* =================================================
                    TECH STACK
                ================================================== */}

                <div className="mt-5 flex items-start justify-between gap-6">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="work-tech-tag border border-white/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.15em] text-[#777d83] transition-colors duration-300 group-hover:border-white/20 group-hover:text-[#a7adb3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="shrink-0 text-xs text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white">
                    VIEW ↗
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* =====================================================
          PROJECT MODAL
      ====================================================== */}

      {selectedProject && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6 lg:p-10"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-white/10 bg-[#090b0d]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/60 text-xl text-white backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white hover:text-black"
              aria-label="Close project"
            >
              ×
            </button>

            {/* =================================================
                MODAL IMAGE
            ================================================== */}

            <div className="relative aspect-16/8 overflow-hidden">
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} preview`}
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#090b0d] via-transparent to-black/20" />

              <div className="absolute bottom-7 left-7 right-7 sm:bottom-10 sm:left-10">
                <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-white/50">
                  {selectedProject.number} /{" "}
                  {projects.length.toString().padStart(2, "0")}
                </p>

                <h2 className="work-project-title-overlay text-[clamp(3.5rem,8vw,8rem)] font-normal leading-[0.8] tracking-[-0.07em]">
                  {selectedProject.title}
                </h2>
              </div>
            </div>

            {/* =================================================
                MODAL CONTENT
            ================================================== */}

            <div className="grid gap-12 p-7 sm:p-10 lg:grid-cols-[1fr_280px] lg:p-14">
              {/* Main information */}
              <div>
                <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#777d83]">
                  {selectedProject.category}
                </p>

                <p className="max-w-2xl text-lg leading-8 text-[#c2c5c8]">
                  {selectedProject.description}
                </p>

                {/* Highlights */}
                <div className="mt-12">
                  <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#777d83]">
                    Highlights
                  </p>

                  <div className="space-y-3">
                    {selectedProject.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex items-center gap-3 border-b border-white/5 pb-3 text-sm text-[#a7adb3]"
                      >
                        <span className="h-1 w-1 rounded-full bg-white/50" />
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* =================================================
                  SIDEBAR
              ================================================== */}

              <div>
                {/* Tech stack */}
                <div>
                  <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#777d83]">
                    Tech Stack
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="work-tech-tag border border-white/10 px-3 py-2 text-[9px] uppercase tracking-[0.15em] text-[#a7adb3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="mt-10 space-y-3">
                  {selectedProject.github !== "#" && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="flex items-center justify-between border border-white/15 px-5 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-black"
                    >
                      GitHub
                      <span>↗</span>
                    </a>
                  )}

                  {selectedProject.website !== "#" && (
                    <a
                      href={selectedProject.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="flex items-center justify-between border border-white/15 px-5 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-black"
                    >
                      Live Website
                      <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
