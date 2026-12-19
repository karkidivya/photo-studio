"use client";

import { Environment, Lightformer } from "@react-three/drei";

/** Warm, offline reflection environment for gold and lacquer frames. */
export default function StudioLights({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.35 * intensity} />
      <directionalLight position={[3, 5, 6]} intensity={1.6 * intensity} color="#ffe2b8" />
      <pointLight position={[-4, -2, 4]} intensity={1.2 * intensity} color="#ff8a3d" decay={0} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} color="#ffe6c2" position={[0, 4, 5]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={2} color="#ff9b4a" position={[-6, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[6, 1, 2]} rotation-y={-Math.PI / 2} scale={[6, 6, 1]} />
        <Lightformer form="ring" intensity={2.5} color="#f6c453" position={[2, 2, 6]} scale={2} />
      </Environment>
    </>
  );
}
