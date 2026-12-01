"use client";

import Image from "next/image";
import { type PointerEvent, useRef } from "react";

export default function ProfilePortrait() {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glare = glareRef.current;
    if (!card || !glare) return;

    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    card.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 9}deg) rotateY(${(x - 0.5) * 9}deg) scale3d(1.015, 1.015, 1.015)`;
    glare.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.30), transparent 34%)`;
    glare.style.opacity = "1";
  };

  const resetCard = () => {
    if (cardRef.current) cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    if (glareRef.current) glareRef.current.style.opacity = "0";
  };

  return (
    <div
      ref={cardRef}
      className="relative z-10 overflow-hidden rounded-4xl border border-white/15 bg-[#0b0f13] shadow-[0_24px_60px_rgba(0,0,0,0.34)] transition-transform duration-200 ease-out will-change-transform"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetCard}
    >
      <Image
        src="/Images/vhi pic 2.jpg"
        alt="Vhi portrait"
        width={1000}
        height={1400}
        className="aspect-3/4 h-auto w-full object-cover object-center"
      />
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,15,20,0)_58%,rgba(11,15,20,0.26)_82%,rgba(11,15,20,0.55)_100%)]" />
    </div>
  );
}
