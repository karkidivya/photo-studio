"use client";

import * as THREE from "three";
import { Suspense, useMemo, useRef, useState, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture, Sparkles } from "@react-three/drei";
import { useCover } from "./Frame3D";

const R = 4.4;
const W = 1.7;
const H = 2.35;

function bentPlane() {
  const g = new THREE.PlaneGeometry(W, H, 24, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const a = x / R;
    p.setX(i, R * Math.sin(a));
    p.setZ(i, R * Math.cos(a) - R);
  }
  g.computeVertexNormals();
  return g;
}

function Panel({
  src,
  angle,
  index,
  geo,
  onOpen,
  draggedRef,
}: {
  src: THREE.Texture;
  angle: number;
  index: number;
  geo: THREE.BufferGeometry;
  onOpen: (i: number) => void;
  draggedRef: MutableRefObject<boolean>;
}) {
  const map = useCover(src, W / H);
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const [hover, setHover] = useState(false);
  const v = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    if (!mesh.current || !mat.current) return;
    mesh.current.getWorldPosition(v);
    const f = THREE.MathUtils.clamp((v.z + R) / (2 * R), 0, 1); // 0 back, 1 front
    mat.current.color.setScalar(0.18 + 0.82 * f ** 1.6);
    const s = THREE.MathUtils.lerp(mesh.current.scale.x, hover ? 1.07 : 1, 0.12);
    mesh.current.scale.setScalar(s);
  });

  return (
    <group rotation-y={angle}>
      <mesh
        ref={mesh}
        geometry={geo}
        position-z={R}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHover(false);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (!draggedRef.current) onOpen(index);
        }}
      >
        <meshBasicMaterial ref={mat} map={map} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Ring({
  urls,
  spinRef,
  progress,
  onOpen,
  draggedRef,
}: {
  urls: string[];
  spinRef: MutableRefObject<number>;
  progress: () => number;
  onOpen: (i: number) => void;
  draggedRef: MutableRefObject<boolean>;
}) {
  const textures = useTexture(urls);
  const geo = useMemo(() => bentPlane(), []);
  const g = useRef<THREE.Group>(null);
  const base = useRef(0);
  const { viewport } = useThree();
  const s = THREE.MathUtils.clamp(viewport.width / 7, 0.5, 1);

  useFrame((_, dt) => {
    if (!g.current) return;
    base.current += spinRef.current * Math.min(dt, 0.05) + 0.06 * Math.min(dt, 0.05);
    spinRef.current *= 0.95;
    g.current.rotation.y = base.current + progress() * Math.PI * 1.2;
  });

  return (
    <group scale={s} rotation-x={0.06}>
      <group ref={g}>
        {textures.map((t, i) => (
          <Panel key={i} src={t} index={i} angle={(i / urls.length) * Math.PI * 2} geo={geo} onOpen={onOpen} draggedRef={draggedRef} />
        ))}
      </group>
    </group>
  );
}

export default function RingScene(props: {
  urls: string[];
  spinRef: MutableRefObject<number>;
  progress: () => number;
  onOpen: (i: number) => void;
  draggedRef: MutableRefObject<boolean>;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <Ring {...props} />
      </Suspense>
      <Sparkles count={50} scale={[12, 6, 10]} size={2.4} speed={0.3} color="#f6c453" opacity={0.7} />
    </>
  );
}
