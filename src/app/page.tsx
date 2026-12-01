"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import WorksSection from "@/components/WorksSection";
import AboutSection from "@/components/AboutSection";
import Ferrofluid from "@/components/Ferrofluid";
import SiteFooter from "@/components/SiteFooter";

const loaderQuotes = [
  "Build with wonder.",
  "Dream in motion.",
  "Design the future.",
  "Create the spark.",
  "Shape what’s next.",
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [quote, setQuote] = useState(loaderQuotes[0]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 1600);

    const randomQuote =
      loaderQuotes[Math.floor(Math.random() * loaderQuotes.length)];

    setQuote(randomQuote);

    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!isLoading) {
      document.body.style.overflow = "";
    }
  }, [isLoading]);

  return (
    <>
      {/* =====================================================
          LOADING SCREEN
      ====================================================== */}

      <div
        className={`loader-overlay ${isLoading ? "is-visible" : "is-hidden"}`}
        aria-live="polite"
        aria-busy={isLoading}
      >
        <div className="loader-noise" />

        <div className="loader-content">
          {/* =================================================
              LOADING LOGO
          ================================================== */}

          <div className="loader-logo-wrap">
            <div
              className="loader-logo-core"
              style={{
                background: "transparent",
                border: "none",
                borderRadius: 0,
                boxShadow: "none",
                outline: "none",
                width: "220px",
                height: "220px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                src="/Images/Evieon loading.png"
                alt="Evieon bunny logo"
                width={200}
                height={200}
                priority
                className="loader-bunny animate-spin select-none bg-transparent object-contain"
                style={{
                  width: "200px",
                  height: "200px",
                  maxWidth: "none",
                  animationDuration: "5s",
                  background: "transparent",
                  border: "none",
                  borderRadius: 0,
                  boxShadow: "none",
                  outline: "none",
                  mixBlendMode: "screen",
                }}
              />
            </div>
          </div>

          {/* =================================================
              LOADING TEXT
          ================================================== */}

          <div className="loader-text-group">
            <p className="loader-kicker">Evieon</p>

            <h3 className="text-white">{quote}</h3>
          </div>

          {/* =================================================
              LOADING BAR
          ================================================== */}

          <div className="loader-bar" aria-hidden="true">
            <span className="loader-bar-fill" />
          </div>
        </div>
      </div>

      {/* =====================================================
          MAIN WEBSITE
      ====================================================== */}

      <div className="min-h-screen w-full overflow-x-hidden bg-[#07090b] text-[#f5f5f5]">
        {/* Ferrofluid background */}
        <div className="ferrofluid-background pointer-events-none fixed inset-0 z-0 opacity-15">
          <Ferrofluid />
        </div>

        <SiteHeader />

        <main className="relative z-10 w-full">
          <HeroSection />
          <WorksSection />
          <AboutSection />
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
