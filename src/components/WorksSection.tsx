"use client";

import { useState } from "react";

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
    visual: "SEQILY",
    accent: "cyan",
    image: "/Images/SEQILY PREVIEW.png",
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
    visual: "FORTRESS_OF_HALE",
    image: "/Images/FORTRESS OF HALE PREVIEW.png",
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
    visual: "MERAKI",
    image: "/Images/MERAKI PREVIEW.png",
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
    visual: "VIVIDE",
    accent: "orange",
    image: "/Images/VIVIDE PREVIEW.png",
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
    visual: "GLOWLAB",
    accent: "green",
    image: "/Images/GLOWLAB PREVIEW.png",
  },
];

export default function WorksSection() {
  const [activeProject, setActiveProject] = useState(0);

  const project = projects[activeProject];

  return (
    <section
      id="work"
      className="works-section relative min-h-svh overflow-hidden bg-transparent text-[#f5f5f5]"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0">
        {/* Cyan glow */}
        <div className="absolute left-[15%] top-[35%] h-87.5 w-87.5 rounded-full bg-[#39eaff]/2.5 blur-[130px]" />

        {/* Purple glow */}
        <div className="absolute right-[10%] top-[45%] h-100 w-100 rounded-full bg-[#a76bff]/2.5 blur-[140px]" />

        {/* Top transition */}
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-[#07090b] to-transparent" />

        {/* Bottom transition */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-[#07090b] to-transparent" />
      </div>

      {/* =====================================================
          MAIN CONTAINER
      ===================================================== */}

      <div className="relative z-10 mx-auto min-h-svh w-full max-w-[1600px] px-4 pb-8 pt-24 sm:px-6 lg:px-8 lg:pb-8 lg:pt-32 2xl:px-12">
        {/* ===================================================
            HEADER
        =================================================== */}

        <div className="mb-16">
          <p className="tech-text text-[0.65rem] uppercase tracking-[0.18em] text-[#8d949a]">
            Selected work / archive
          </p>

          <h2 className="mt-3 text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.8] tracking-[-0.08em]">
            Works <em className="font-normal text-[#777d83]">archive</em>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-[#858a8f]">
            A collection of digital experiences, interfaces, and systems
            designed to make complex ideas feel simple.
          </p>
        </div>

        {/* ===================================================
            WORKS INTERFACE
        =================================================== */}

        <div className="grid min-h-130 gap-10 lg:grid-cols-[280px_1fr]">
          {/* =================================================
              LEFT PROJECT MENU
          ================================================= */}

          <aside className="works-menu">
            <div className="works-menu-header">
              <span className="tech-text">Projects</span>

              <span className="tech-text">
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            <div className="works-menu-list">
              {projects.map((item, index) => {
                const isActive = index === activeProject;

                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => setActiveProject(index)}
                    className={`works-menu-item ${isActive ? "is-active" : ""}`}
                  >
                    {/* Number */}
                    <span className="works-menu-number">{item.number}</span>

                    {/* Title */}
                    <span className="works-menu-title">{item.title}</span>

                    {/* Category */}
                    <span className="works-menu-category">{item.category}</span>

                    {/* Active indicator */}
                    <span className="works-menu-indicator">
                      <span />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom instruction */}
            <div className="works-menu-footer">
              <div className="flex items-center gap-3">
                <span className="works-menu-dot" />
                <span className="tech-text">Select project</span>
              </div>
            </div>

            {/* Progress */}
            <div className="works-project-progress">
              <span>{project.number}</span>

              <div className="works-progress-line">
                <div
                  style={{
                    width: `${((activeProject + 1) / projects.length) * 100}%`,
                  }}
                />
              </div>

              <span>{String(projects.length).padStart(2, "0")}</span>
            </div>
          </aside>

          {/* =================================================
              RIGHT PROJECT DETAILS
          ================================================= */}

          <main key={project.number} className="works-project">
            {/* Project visual */}
            <div
              className={`works-project-visual works-project-${project.accent} relative overflow-hidden`}
            >
              {/* Background Image */}
              <img
                src={project.image}
                alt={`${project.title} Preview`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/40 bg-linear-to-t from-black/80 via-transparent to-black/20" />

              {/* Background glow */}
              <div className="works-project-glow z-10" />

              {/* Grid */}
              <div className="works-project-grid z-10" />

              {/* Project number */}
              <div className="absolute left-8 top-8 z-20">
                <span className="tech-text text-[0.65rem] uppercase tracking-[0.2em] text-white/70 drop-shadow-md">
                  Project / {project.number}
                </span>
              </div>

              {/* Bottom label */}
              <div className="absolute bottom-8 left-8 right-8 z-20 flex items-end justify-between">
                <div>
                  <p className="tech-text text-[0.55rem] uppercase tracking-[0.18em] text-white/60 drop-shadow-md">
                    Selected work
                  </p>

                  <p className="mt-1 text-sm text-white/90 drop-shadow-md">
                    {project.category}
                  </p>
                </div>

                <span className="tech-text text-[0.55rem] uppercase tracking-[0.18em] text-white/60 drop-shadow-md">
                  2026
                </span>
              </div>
            </div>

            {/* =================================================
                PROJECT INFORMATION
            ================================================= */}

            <div className="works-project-info">
              <div>
                <p className="tech-text text-[0.65rem] uppercase tracking-[0.18em] text-[#8d949a]">
                  {project.category}
                </p>

                <h3>{project.title}</h3>
              </div>

              <div>
                <p className="max-w-xl text-sm leading-relaxed text-[#858a8f]">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="mt-6 space-y-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-3 text-xs text-[#b7bcc0]"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#7fe7a5] shadow-[0_0_8px_rgba(127,231,165,0.8)]" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
