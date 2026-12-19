"use client";

import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";

const PALETTE = ["#f29f1b", "#f7b52a", "#e8701a", "#ffd04a", "#c4162f"];
const tmp = new THREE.Object3D();

/** Small seeded PRNG so particle layouts are stable between renders. */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const col = new THREE.Color();

/** Marigold and rose petals drifting down through the scene. */
export function Petals({ count = 90, depth = 6 }: { count?: number; depth?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const { viewport } = useThree();
  const w = viewport.width * 1.3;
  const h = viewport.height * 1.2;

  const seeds = useMemo(() => {
    const r = rng(count * 7919);
    return Array.from({ length: count }, (_, i) => ({
        x: (r() - 0.5) * w,
        y: (r() - 0.5) * h,
        z: -r() * depth + 1.5,
        s: 0.6 + r() * 0.8,
        v: 0.15 + r() * 0.35,
        r: r() * Math.PI * 2,
        rv: (r() - 0.5) * 2,
        sway: r() * Math.PI * 2,
        c: PALETTE[i % PALETTE.length],
      }));
  }, [count, w, h, depth]);

  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    seeds.forEach((p, i) => m.setColorAt(i, col.set(p.c)));
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [seeds]);

  useFrame((state, dt) => {
    const m = ref.current;
    if (!m) return;
    const t = state.clock.elapsedTime;
    const step = Math.min(dt, 0.05);
    seeds.forEach((p, i) => {
      p.y -= p.v * step;
      p.r += p.rv * step;
      if (p.y < -h / 2 - 0.5) p.y = h / 2 + 0.5;
      tmp.position.set(p.x + Math.sin(t * 0.6 + p.sway) * 0.35, p.y, p.z);
      tmp.rotation.set(p.r, p.r * 0.7, p.r * 0.3);
      tmp.scale.set(p.s * 1.3, p.s * 0.22, p.s);
      tmp.updateMatrix();
      m.setMatrixAt(i, tmp.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.055, 8, 6]} />
      <meshStandardMaterial roughness={0.6} side={THREE.DoubleSide} />
    </instancedMesh>
  );
}

/** Toran: swags of marigold garlands across the top with hanging strands. */
export function Toran({ y, width, swags = 5, z = 0.5 }: { y: number; width: number; swags?: number; z?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);

  const points = useMemo(() => {
    const pts: { p: [number, number, number]; c: string }[] = [];
    const sw = width / swags;
    for (let s = 0; s < swags; s++) {
      const x0 = -width / 2 + s * sw;
      const n = 22;
      for (let i = 0; i <= n; i++) {
        const t = i / n;
        const sag = 0.55 * (1 - (2 * t - 1) ** 2);
        pts.push({ p: [x0 + t * sw, y - sag, z], c: i % 2 ? "#f7b52a" : "#e8701a" });
      }
      // hanging strand at the swag joint
      const len = s % 2 ? 4 : 7;
      for (let k = 1; k <= len; k++) pts.push({ p: [x0, y - k * 0.13, z], c: k % 3 === 0 ? "#c4162f" : "#f29f1b" });
    }
    const lenEnd = 7;
    for (let k = 1; k <= lenEnd; k++) pts.push({ p: [width / 2, y - k * 0.13, z], c: "#f29f1b" });
    return pts;
  }, [width, swags, y, z]);

  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    points.forEach((q, i) => {
      tmp.position.set(...q.p);
      tmp.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      tmp.scale.setScalar(1);
      tmp.updateMatrix();
      m.setMatrixAt(i, tmp.matrix);
      m.setColorAt(i, col.set(q.c));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [points]);

  useFrame((state) => {
    if (group.current) group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.7) * 0.006;
  });

  return (
    <group ref={group}>
      <instancedMesh ref={ref} args={[undefined, undefined, points.length]}>
        <icosahedronGeometry args={[0.085, 1]} />
        <meshStandardMaterial roughness={0.75} flatShading />
      </instancedMesh>
    </group>
  );
}
