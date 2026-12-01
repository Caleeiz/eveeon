"use client";

import { useEffect, useMemo, useState } from "react";

import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Ferrofluid from "@/components/Ferrofluid";
import MetallicText from "@/components/MetallicText";

type Category =
  | "all"
  | "digital art"
  | "layout"
  | "logo/branding"

type CanvasPiece = {
  number: string;
  title: string;
  category: Exclude<Category, "all">;
  description: string;
  software: string;
  image: string;
  size: "large" | "wide" | "tall" | "normal";
};

const canvasPieces: CanvasPiece[] = [
  {
    number: "01",
    title: "Stay Focus",
    category: "layout",
    description: "Hypnotic 3D neon green typographic poster",
    software: "Adobe Illustrator",
    image: "/Images/StayFocus Poster.png",
    size: "tall",
  },
  {
    number: "02",
    title: "Caesium Poster",
    category: "layout",
    description: "Minimalist scientific layout with a bold gradient CS shape",
    software: "Adobe Illustrator",
    image: "/Images/Caesium Poster.png",
    size: "tall",
  },
  {
    number: "03",
    title: "Brant Wuwa Fanart",
    category: "digital art",
    description:
      "A vibrant and dynamic fanart of my favorite character Brant from Wuwa.",
    software: "Krita",
    image: "/Images/Brant fanart.png",
    size: "tall",
  },
  {
    number: "04",
    title: "NyxenOS var1 Poster",
    category: "layout",
    description: "A sleek 3D isometric typography with violet-to-cyan lighting.",
    software: "Adobe Illustrator",
    image: "/Images/Nyxen var1 Poster.png",
    size: "tall",
  },
   
];

const filters: { label: string; value: Category }[] = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Digital Art",
    value: "digital art",
  },
  {
    label: "Layout",
    value: "layout",
  },
  {
    label: "Logo/Branding",
    value: "logo/branding",
  },
];

export default function CanvasPage() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [selectedPiece, setSelectedPiece] = useState<CanvasPiece | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handleCloseModal = () => {
    setSelectedPiece(null);
    setIsLightboxOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
        } else if (selectedPiece) {
          setSelectedPiece(null);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, selectedPiece]);

  const filteredPieces = useMemo(() => {
    if (activeFilter === "all") {
      return canvasPieces;
    }

    return canvasPieces.filter((piece) => piece.category === activeFilter);
  }, [activeFilter]);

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

        {/* DARK OVERLAY */}
        <div className="pointer-events-none fixed inset-0 z-1 bg-[#07090b]/40" />

        {/* =====================================================
            HERO
        ====================================================== */}
        <section className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-[1600px] items-center px-4 pt-20 sm:px-6 lg:px-8 2xl:px-12">
          <div className="w-full text-center">
            {/* SMALL LABEL */}
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#a7adb3]">
              Creative canvas
            </p>

            {/* METALLIC TITLE */}
            <div className="mx-auto h-[clamp(12rem,20vw,26rem)] w-full max-w-[1900px] overflow-visible">
              <MetallicText
                text="MY CANVAS"
                className="h-full w-full scale-[0.80]"
              />
            </div>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#777d83]">
              A place for visual experiments, interface studies, graphic
              explorations, and ideas shaped through motion and form.
            </p>
          </div>
        </section>

        {/* =====================================================
            PORTFOLIO HEADER + FILTERS
        ====================================================== */}
        <section className="relative z-10 mx-auto max-w-[1800px] px-4 pb-10 sm:px-6 lg:px-8 2xl:px-12">
          {/* HEADER */}
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#777d83]">
                Portfolio
              </p>

              <p className="mt-2 text-sm text-[#a7adb3]">
                {filteredPieces.length.toString().padStart(2, "0")} selected
                pieces
              </p>
            </div>

            <p className="hidden text-[10px] uppercase tracking-[0.25em] text-[#555b61] md:block">
              Click a piece to explore
            </p>
          </div>

          {/* BORDER */}
          <div className="mt-8 h-px w-full bg-white/10" />

          {/* =====================================================
              FILTERS BELOW BORDER
          ====================================================== */}
          <div className="mt-7 flex flex-wrap justify-end gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;

              return (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  className={`
                    border px-5 py-3
                    text-[9px]
                    uppercase
                    tracking-[0.22em]
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? "border-white bg-white text-black"
                        : "border-white/15 bg-transparent text-[#777d83] hover:border-white/35 hover:text-white"
                    }
                  `}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* =====================================================
            GALLERY
        ====================================================== */}
        <section className="relative z-10 mx-auto max-w-[1800px] px-4 pb-40 sm:px-6 lg:px-8 2xl:px-12">
          <div className="grid auto-rows-45 grid-cols-2 gap-3 sm:auto-rows-52.5 sm:gap-4 md:grid-cols-4 lg:auto-rows-57.5">
            {filteredPieces.map((piece) => {
              let sizeClasses = "";

              switch (piece.size) {
                case "large":
                  sizeClasses =
                    "col-span-2 row-span-2 sm:col-span-2 sm:row-span-2";
                  break;

                case "wide":
                  sizeClasses =
                    "col-span-2 row-span-1 sm:col-span-2 sm:row-span-1";
                  break;

                case "tall":
                  sizeClasses =
                    "col-span-1 row-span-2 sm:col-span-1 sm:row-span-2";
                  break;

                default:
                  sizeClasses =
                    "col-span-1 row-span-1 sm:col-span-1 sm:row-span-1";
                  break;
              }

              return (
                <article
                  key={piece.number}
                  onClick={() => setSelectedPiece(piece)}
                  className={`group relative cursor-pointer overflow-hidden border border-white/10 bg-[#090c0f] ${sizeClasses}`}
                >
                  {/* IMAGE */}
                  <img
                    src={piece.image}
                    alt={piece.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-80 grayscale-15 transition-all duration-700 ease-out group-hover:scale-[1.05] group-hover:opacity-100"
                  />

                  {/* DARK OVERLAY */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />

                  {/* TOP NUMBER */}
                  <span className="absolute left-4 top-4 text-[9px] tracking-[0.25em] text-white/60">
                    {piece.number}
                  </span>

                  {/* CATEGORY */}
                  <span className="absolute right-4 top-4 border border-white/10 bg-black/30 px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-white/60 backdrop-blur-md">
                    {piece.category}
                  </span>

                  {/* OPEN ICON */}
                  <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/30 text-sm text-white backdrop-blur-md transition-all duration-300 group-hover:border-white/40 group-hover:bg-white group-hover:text-black">
                    ↗
                  </span>

                  {/* TITLE */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h2 className="text-xl font-normal tracking-tight text-white sm:text-2xl">
                      {piece.title}
                    </h2>

                    <p className="mt-1 max-w-[85%] text-[9px] uppercase tracking-[0.18em] text-white/50 opacity-0 transition-all duration-300 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100">
                      View piece ↗
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* EMPTY STATE */}
          {filteredPieces.length === 0 && (
            <div className="flex min-h-75 items-center justify-center border border-white/10">
              <p className="text-xs uppercase tracking-[0.25em] text-[#555b61]">
                No pieces in this category
              </p>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />

      {/* =====================================================
          PIECE MODAL
      ====================================================== */}
      {selectedPiece && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6 lg:p-10"
          onClick={handleCloseModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto border border-white/10 bg-[#090b0d]"
            onClick={(event) => event.stopPropagation()}
          >
         {/* CLOSE BUTTON */}
<button
  type="button"
  onClick={handleCloseModal}
  className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#14171c]/90 text-white shadow-[0_4px_20px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white hover:bg-white hover:text-black"
  aria-label="Close artwork"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
</button>

            {/* CLICKABLE FULL-PREVIEW IMAGE */}
            <div
              onClick={() => setIsLightboxOpen(true)}
              className="group relative flex min-h-80 cursor-zoom-in items-center justify-center overflow-hidden bg-[#050708] p-6 sm:min-h-112.5 sm:p-10"
            >
              <img
                src={selectedPiece.image}
                alt={selectedPiece.title}
                className="max-h-[65vh] w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />

              {/* EXPAND HINT BADGE */}
              <span className="absolute bottom-5 right-5 z-20 border border-white/15 bg-black/70 px-3.5 py-2 text-[9px] uppercase tracking-[0.22em] text-white/80 backdrop-blur-md transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                Click to expand ⤢
              </span>
            </div>

            {/* TITLE HEADER */}
            <div className="border-t border-white/10 px-7 pt-7 sm:px-10 sm:pt-10 lg:px-14">
              <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-white/50">
                {selectedPiece.number} /{" "}
                {canvasPieces.length.toString().padStart(2, "0")}
              </p>

              <h2 className="text-[clamp(2.5rem,6vw,5.5rem)] font-normal leading-[0.9] tracking-tighter text-white">
                {selectedPiece.title}
              </h2>
            </div>

            {/* MODAL CONTENT */}
            <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_260px] lg:p-14">
              {/* DESCRIPTION */}
              <div>
                <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#777d83]">
                  {selectedPiece.category}
                </p>

                <p className="max-w-2xl text-lg leading-8 text-[#c2c5c8]">
                  {selectedPiece.description}
                </p>
              </div>

              {/* DETAILS */}
              <div>
                <p className="mb-5 text-[10px] uppercase tracking-[0.3em] text-[#777d83]">
                  Details
                </p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <span className="text-xs text-[#555b61]">Software</span>

                    <span className="text-right text-xs text-[#a7adb3]">
                      {selectedPiece.software}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <span className="text-xs text-[#555b61]">Category</span>

                    <span className="text-xs capitalize text-[#a7adb3]">
                      {selectedPiece.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <span className="text-xs text-[#555b61]">Piece</span>

                    <span className="text-xs text-[#a7adb3]">
                      {selectedPiece.number}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          FULLSCREEN LIGHTBOX OVERLAY (SAME PAGE)
      ====================================================== */}
      {selectedPiece && isLightboxOpen && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-110 flex cursor-zoom-out items-center justify-center bg-black/95 p-4 backdrop-blur-lg sm:p-8"
        >
          <button
  type="button"
  onClick={() => setIsLightboxOpen(false)}
  className="fixed right-6 top-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-[#14171c]/90 text-white shadow-[0_4px_20px_rgba(0,0,0,0.9)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white hover:bg-white hover:text-black"
  aria-label="Exit fullscreen view"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
</button>

          <img
            src={selectedPiece.image}
            alt={selectedPiece.title}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] max-w-[94vw] cursor-default object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}