"use client";

import { useEffect, useState } from "react";
import MetallicPaint from "@/components/MetallicPaint";

interface MetallicTextProps {
  text: string;
  className?: string;
}

export default function MetallicText({
  text,
  className = "",
}: MetallicTextProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const createTextImage = async () => {
      // Make sure Molgan is loaded
      await document.fonts.load('400 220px "Molgan"');

      const fontSize = 220;
      const font = `400 ${fontSize}px "Molgan"`;

      const measureCanvas = document.createElement("canvas");
      const measureCtx = measureCanvas.getContext("2d");

      if (!measureCtx) return;

      measureCtx.font = font;

      const metrics = measureCtx.measureText(text);

      const paddingX = 40;
      const paddingY = 30;

      const width = Math.ceil(metrics.width + paddingX * 2);
      const height = fontSize + paddingY * 2;

      const canvas = document.createElement("canvas");

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");

      if (!ctx) return;

      // Transparent background
      ctx.clearRect(0, 0, width, height);

      // Metallic shape: use a dark opaque color so the alpha mask preserves the
      // letter shape instead of being mistaken for background by the shader's
      // processing step.
      ctx.fillStyle = "#111111";
      ctx.font = font;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillText(text, width / 2, height / 2);

      const dataUrl = canvas.toDataURL("image/png");

      if (!cancelled) {
        setImageSrc(dataUrl);
      }
    };

    createTextImage();

    return () => {
      cancelled = true;
    };
  }, [text]);

  return (
    <div className={`relative h-full w-full overflow-visible ${className}`}>
      {imageSrc && (
        <MetallicPaint
          imageSrc={imageSrc}
          seed={42}
          scale={2.2}
          refraction={0.012}
          blur={0.01}
          liquid={0.65}
          speed={0.3}
          brightness={1.8}
          contrast={0.6}
          angle={0}
          fresnel={1}
          lightColor="#ffffff"
          darkColor="#08090b"
          patternSharpness={1}
          waveAmplitude={1}
          noiseScale={0.5}
          chromaticSpread={1.5}
          mouseAnimation={false}
          distortion={0.8}
          contour={0.15}
          tintColor="#b0eeff"
        />
      )}
    </div>
  );
}
