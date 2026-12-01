"use client";

import {
  Edges,
  Environment,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
  Text,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";

function subscribeToTheme(onThemeChange: () => void) {
  const observer = new MutationObserver(onThemeChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("light-mode");
}

function getServerThemeSnapshot() {
  return false;
}

function CubeMesh({ lightMode }: { lightMode: boolean }) {
  const cubeRef = useRef<THREE.Mesh>(null);
  const mouseOffset = useRef({ x: 0, y: 0 });

  const transmissionBg = useMemo(
    () => new THREE.Color(lightMode ? "#f4f6f9" : "#070b12"),
    [lightMode],
  );

  useFrame((state, delta) => {
    if (!cubeRef.current) return;

    const time = state.clock.elapsedTime;
    const damping = 1 - Math.exp(-5 * delta);

    // Smooth mouse offset only so continuous rotation stays crisp
    mouseOffset.current.x = THREE.MathUtils.lerp(
      mouseOffset.current.x,
      state.pointer.x,
      damping,
    );
    mouseOffset.current.y = THREE.MathUtils.lerp(
      mouseOffset.current.y,
      state.pointer.y,
      damping,
    );

    // Automatic + mouse rotation
    cubeRef.current.rotation.x =
      Math.sin(time * 0.34) * 0.12 -
      time * 0.045 +
      mouseOffset.current.y * 0.18;
    cubeRef.current.rotation.y = time * 0.16 + mouseOffset.current.x * 0.3;
    cubeRef.current.rotation.z =
      Math.sin(time * 0.28) * 0.06 + mouseOffset.current.x * 0.05;

    // Floating + subtle horizontal sway
    cubeRef.current.position.y = Math.sin(time * 0.8) * 0.08;
    cubeRef.current.position.x = mouseOffset.current.x * 0.08;
  });

  return (
    <RoundedBox
      ref={cubeRef}
      args={[2.8, 2.8, 2.8]}
      radius={0.1}
      smoothness={8}
      position={[0, 0, 0]}
    >
      <MeshTransmissionMaterial
        color={lightMode ? "#f8fafc" : "#d8f7ff"}
        background={transmissionBg}
        transmission={lightMode ? 0.92 : 1}
        thickness={lightMode ? 0.45 : 0.7}
        roughness={lightMode ? 0.04 : 0.06}
        metalness={lightMode ? 0.18 : 0}
        ior={lightMode ? 1.38 : 1.48}
        reflectivity={1}
        envMapIntensity={lightMode ? 1.75 : 1}
        iridescence={lightMode ? 0.35 : 0}
        iridescenceIOR={1.3}
        chromaticAberration={lightMode ? 0.08 : 0.1}
        anisotropicBlur={0.02}
        distortion={0.06}
        distortionScale={0.15}
        temporalDistortion={0.03}
        attenuationColor={lightMode ? "#cbd5e1" : "#ffffff"}
        attenuationDistance={lightMode ? 3.2 : 10}
        resolution={512}
        samples={6}
        backside
      />

      <Edges
        color={lightMode ? "#94a3b8" : "#eafcff"}
        linewidth={1.5}
        transparent
        opacity={lightMode ? 0.55 : 0.8}
      />
    </RoundedBox>
  );
}

export default function HeroCube() {
  const lightMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  return (
    <div className="cube-scene" aria-label="Eveeon cube display">
      <div className="cube-canvas" aria-hidden="true">
        <Canvas
          dpr={[1, 2]}
          camera={{
            position: [0, 0, 7.5],
            fov: 38,
          }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: "high-performance",
          }}
        >
          {/* =========================
              LIGHTING
          ========================= */}
          <ambientLight intensity={lightMode ? 0.25 : 0.4} />

          <directionalLight
            position={[4, 5, 6]}
            intensity={lightMode ? 1.8 : 2.5}
            color={lightMode ? "#ffffff" : "#dffcff"}
          />

          <pointLight
            position={[-2.5, 1, 3]}
            intensity={lightMode ? 2.5 : 1.8}
            distance={12}
            color="#39eaff"
          />

          <pointLight
            position={[2.5, -1, 3]}
            intensity={lightMode ? 2.2 : 1.5}
            distance={12}
            color="#a76bff"
          />

          <pointLight
            position={[0, 3, 2]}
            intensity={lightMode ? 1.8 : 1.2}
            distance={12}
            color="#ffb86b"
          />

          {/* =========================
              HIGH-CONTRAST SILVER ENVIRONMENT
          ========================= */}
          <Environment resolution={256} background={false}>
            {/* Neutral cool-silver base */}
            <color
              attach="background"
              args={[lightMode ? "#cbd5e1" : "#05080f"]}
            />

            {/* Bright pure-white overhead softbox for silver highlights */}
            <Lightformer
              form="rect"
              intensity={lightMode ? 4.5 : 2.5}
              color="#ffffff"
              position={[0, 5, 3]}
              rotation={[Math.PI / 3, 0, 0]}
              scale={[12, 3, 1]}
            />

            {/* Deep charcoal blade on the left to carve out 3D face separation */}
            <Lightformer
              form="rect"
              intensity={lightMode ? 0.4 : 2.0}
              color={lightMode ? "#0f172a" : "#39eaff"}
              position={[-5, 0.5, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[10, 5, 1]}
            />

            {/* Crisp ice-white / silver rim on the right */}
            <Lightformer
              form="rect"
              intensity={lightMode ? 3.8 : 1.8}
              color={lightMode ? "#f1f5f9" : "#a76bff"}
              position={[5, -1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[10, 4, 1]}
            />

            {/* Dark lower-angle reflection strip for metallic depth */}
            <Lightformer
              form="rect"
              intensity={lightMode ? 0.5 : 1.2}
              color={lightMode ? "#1e293b" : "#ffb86b"}
              position={[0, -5, 2]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={[12, 3, 1]}
            />
          </Environment>

          {/* =========================
              EVIEON TEXT
          ========================= */}
          <Text
            position={[0, 0, -2.4]}
            font="/fonts/MolganRegular-YqWj2.otf"
            fontSize={1.55}
            lineHeight={0.72}
            letterSpacing={0.07}
            color={lightMode ? "#334155" : "#b0eeff"}
            fillOpacity={0.95}
            anchorX="center"
            anchorY="middle"
            textAlign="center"
          >
            E V I E O N
          </Text>

          {/* =========================
              GLASS CUBE
          ========================= */}
          <CubeMesh lightMode={lightMode} />
        </Canvas>
      </div>
    </div>
  );
}