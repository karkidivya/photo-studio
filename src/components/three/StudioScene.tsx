"use client";

import * as THREE from "three";
import { Suspense, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Frame3D, { type Moulding } from "./Frame3D";
import StudioLights from "./StudioLights";

export type StudioState = {
  url: string;
  moulding: Moulding;
  mat: string | null;
  size: [number, number];
  landscape: boolean;
  wall: string;
};

function Framed({ s }: { s: StudioState }) {
  const g = useRef<THREE.Group>(null);
  const [a, b] = s.landscape ? [s.size[1], s.size[0]] : s.size;
  const longest = Math.max(a, b);
  // bigger prints read a little bigger, but always fit the stage
  const fit = 2 + Math.min(1, longest / 36) * 0.8;
  const w = (a / longest) * fit;
  const h = (b / longest) * fit;
  const matW = s.mat ? 0.22 + fit * 0.04 : 0;
  const border = 2 * (matW + s.moulding.width) + 0.1;
  const { viewport } = useThree();
  const k = Math.min(1, (viewport.width * 0.86) / (w + border), (viewport.height * 0.86) / (h + border));

  useFrame((state) => {
    if (g.current) g.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.05;
  });

  return (
    <group ref={g} scale={k}>
      <Frame3D key={s.url} url={s.url} w={w} h={h} moulding={s.moulding} mat={s.mat} matWidth={matW || 0.3} />
    </group>
  );
}

export default function StudioScene({ s }: { s: StudioState }) {
  return (
    <>
      <color attach="background" args={[s.wall]} />
      <StudioLights intensity={1.1} />
      <directionalLight
        position={[-3, 4, 6]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0005}
      />
      <mesh position-z={-0.02} receiveShadow>
        <planeGeometry args={[30, 20]} />
        <meshStandardMaterial color={s.wall} roughness={1} />
      </mesh>
      <Suspense fallback={null}>
        <Framed s={s} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minAzimuthAngle={-0.7}
        maxAzimuthAngle={0.7}
        minPolarAngle={Math.PI / 2 - 0.45}
        maxPolarAngle={Math.PI / 2 + 0.3}
        rotateSpeed={0.6}
      />
    </>
  );
}
