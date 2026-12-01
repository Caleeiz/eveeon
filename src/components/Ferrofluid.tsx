"use client";

import { useEffect, useRef } from "react";
import { Mesh, Program, Renderer, Triangle } from "ogl";

const vertex = `
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const fragment = `
precision highp float;

uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uTime;
uniform float uLightMode;
varying vec2 vUv;

float noise(vec2 p) {
  return sin(p.x) * sin(p.y);
}

float fluid(vec2 p) {
  float value = 0.0;
  value += noise(p * 1.2 + vec2(uTime * 0.17, -uTime * 0.12));
  value += 0.55 * noise(p * 2.3 + vec2(-uTime * 0.11, uTime * 0.15));
  value += 0.3 * noise(p * 4.6 + vec2(uTime * 0.08));
  return value;
}

void main() {
  vec2 uv = vUv - 0.5;
  uv.x *= uResolution.x / uResolution.y;

  vec2 mouse = uMouse - 0.5;
  mouse.x *= uResolution.x / uResolution.y;
  float distanceToMouse = length(uv - mouse);
  vec2 magnet = normalize(uv - mouse + 0.0001) * exp(-distanceToMouse * 5.0) * 0.24;
  float field = fluid(uv * 3.1 - magnet * 3.0);

  float rings = 1.0 - smoothstep(0.02, 0.09, abs(sin(field * 8.0)));
  float glow = 1.0 - smoothstep(0.04, 0.38, abs(sin(field * 8.0)));
  float centerFade = smoothstep(1.15, 0.12, length(uv));
  float vignette = mix(centerFade, mix(0.72, 1.0, centerFade), uLightMode);

  vec3 silver = mix(
    vec3(0.78, 0.80, 0.82),
    vec3(0.52, 0.55, 0.59),
    uLightMode
  );
  vec3 charcoal = mix(
    vec3(0.30, 0.33, 0.36),
    vec3(0.32, 0.35, 0.40),
    uLightMode
  );
  vec3 color = mix(charcoal, silver, smoothstep(-1.2, 1.3, field));
  color *= rings * 0.68 + glow * 0.075;

  float ringOpacity = mix(0.55, 0.88, uLightMode);
  gl_FragColor = vec4(color, (rings * ringOpacity + glow * 0.12) * vignette);
}`;

export default function Ferrofluid() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({
      alpha: true,
      dpr: Math.min(window.devicePixelRatio, 1.5),
    });
    const gl = renderer.gl;
    const canvas = gl.canvas;
    canvas.className = "h-full w-full";
    container.appendChild(canvas);

    const uniforms = {
      uResolution: { value: [1, 1] },
      uMouse: { value: [0.5, 0.5] },
      uTime: { value: 0 },
      uLightMode: { value: 0 },
    };
    const program = new Program(gl, { vertex, fragment, uniforms });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      renderer.setSize(width, height);
      uniforms.uResolution.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
    };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = container.getBoundingClientRect();
      uniforms.uMouse.value = [
        (event.clientX - bounds.left) / bounds.width,
        1 - (event.clientY - bounds.top) / bounds.height,
      ];
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    resize();

    let frame = 0;
    const render = (time: number) => {
      uniforms.uTime.value = time * 0.001;
      uniforms.uLightMode.value = document.documentElement.classList.contains(
        "light-mode",
      )
        ? 1
        : 0;
      renderer.render({ scene: mesh });
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      container.removeChild(canvas);
      renderer.gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
}
