"use client";

import * as THREE from "three";
import { Suspense, useRef, type RefObject } from "react";
import { useInView } from "framer-motion";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import Frame3D, { MOULDINGS } from "./Frame3D";
import { Petals, Toran } from "./Marigolds";
import StudioLights from "./StudioLights";
import { ids, tex } from "@/lib/images";

function Scene({ reduced }: { reduced: boolean }) {
  const { viewport } = useThree();
  const wide = viewport.width > viewport.height * 1.05;
  const main = useRef<THREE.Group>(null);

  useFrame((state) => {
    const g = main.current;
    if (!g) return;
    const px = reduced ? 0 : state.pointer.x;
    const py = reduced ? 0 : state.pointer.y;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, -0.18 + px * 0.35, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -py * 0.18, 0.05);
  });

  const mx = wide ? viewport.width * 0.22 : 0;
  const my = wide ? -0.15 : -0.2;
  const ms = wide ? Math.min(1, viewport.height / 7.2) : Math.min(viewport.height / 6, viewport.width / 4.6);

  return (
    <>
      <StudioLights />
      <Toran y={viewport.height / 2 + 0.05} width={viewport.width + 0.4} swags={wide ? 6 : 3} z={0.6} />

      <group position={[mx, my, 0]} scale={ms}>
        <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.15} floatIntensity={0.5}>
          <group ref={main}>
            <Frame3D url={tex(ids.bride, 900)} w={2.3} h={3.1} moulding={MOULDINGS[0]} matWidth={0.26} />
          </group>
        </Float>
      </group>

      {/* memories floating behind, at different depths */}
      <Float speed={reduced ? 0 : 1} floatIntensity={0.8} rotationIntensity={0.3}>
        <group position={wide ? [mx - 1.6, 2.1, -3.8] : [-1.9, my + 1.2, -3]} rotation={[0.05, 0.35, -0.06]} scale={0.55}>
          <Frame3D url={tex(ids.handsRed, 700)} w={1.6} h={2.1} moulding={MOULDINGS[2]} mat={null} glass={false} />
        </group>
      </Float>
      <Float speed={reduced ? 0 : 1.2} floatIntensity={0.7} rotationIntensity={0.3}>
        <group position={wide ? [mx + 2.6, 1.9, -3.4] : [2, my + 1.6, -3.6]} rotation={[0, -0.4, 0.08]} scale={0.5}>
          <Frame3D url={tex(ids.boudha, 700)} w={2.2} h={1.5} moulding={MOULDINGS[1]} mat="#f3eadb" matWidth={0.18} glass={false} />
        </group>
      </Float>
      <Float speed={reduced ? 0 : 0.9} floatIntensity={0.9} rotationIntensity={0.25}>
        <group position={wide ? [mx + 2.4, -2.1, -2.2] : [1.8, my - 1.6, -2.6]} rotation={[0.1, -0.5, -0.05]} scale={0.45}>
          <Frame3D url={tex(ids.mehendi, 700)} w={1.5} h={2} moulding={MOULDINGS[4]} mat={null} glass={false} />
        </group>
      </Float>

      {!reduced && <Petals count={wide ? 110 : 60} />}
      <Sparkles count={70} scale={[viewport.width, viewport.height, 4]} size={2.6} speed={reduced ? 0 : 0.35} color="#f6c453" opacity={0.8} />
    </>
  );
}

export default function HeroScene({ eventSource }: { eventSource: RefObject<HTMLElement | null> }) {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // stop rendering once the hero has scrolled out of view
  const visible = useInView(eventSource as RefObject<HTMLElement>, { margin: "100px 0px" });
  return (
    <Canvas
      frameloop={visible ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 9], fov: 35 }}
      gl={{ alpha: true, antialias: true }}
      eventSource={eventSource as RefObject<HTMLElement>}
      eventPrefix="client"
    >
      <Suspense fallback={null}>
        <Scene reduced={reduced} />
      </Suspense>
    </Canvas>
  );
}
