"use client";

import * as THREE from "three";
import { useMemo } from "react";
import { useTexture } from "@react-three/drei";

export type Moulding = {
  id: string;
  name: string;
  color: string;
  metalness: number;
  roughness: number;
  bead: string; // colour of the raised inner lip
  beadMetal: number;
  width: number; // face width
  depth: number;
};

export const MOULDINGS: Moulding[] = [
  { id: "royal-gold", name: "Royal gold", color: "#d6a64c", metalness: 1, roughness: 0.28, bead: "#f3d58e", beadMetal: 1, width: 0.34, depth: 0.16 },
  { id: "newari-wood", name: "Newari carved wood", color: "#4a2b18", metalness: 0, roughness: 0.62, bead: "#c99a43", beadMetal: 1, width: 0.36, depth: 0.18 },
  { id: "sindoor", name: "Sindoor lacquer", color: "#9e1024", metalness: 0.15, roughness: 0.25, bead: "#e9c06c", beadMetal: 1, width: 0.3, depth: 0.15 },
  { id: "bronze", name: "Antique bronze", color: "#8a6236", metalness: 0.9, roughness: 0.45, bead: "#5b3d20", beadMetal: 0.9, width: 0.3, depth: 0.14 },
  { id: "silver", name: "Silver leaf", color: "#cfd3d8", metalness: 1, roughness: 0.25, bead: "#f4f6f8", beadMetal: 1, width: 0.28, depth: 0.13 },
  { id: "black", name: "Matte black", color: "#151314", metalness: 0.1, roughness: 0.8, bead: "#2a2627", beadMetal: 0.1, width: 0.2, depth: 0.12 },
  { id: "white", name: "Gallery white", color: "#f3f0ea", metalness: 0, roughness: 0.7, bead: "#e2ddd4", beadMetal: 0, width: 0.2, depth: 0.12 },
];

function sideGeometry(len: number, b: number, depth: number) {
  const s = new THREE.Shape();
  s.moveTo(-len / 2, 0);
  s.lineTo(len / 2, 0);
  s.lineTo(len / 2 - b, -b);
  s.lineTo(-len / 2 + b, -b);
  s.closePath();
  const bevel = Math.min(0.035, b * 0.18);
  const g = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.6,
    bevelSegments: 4,
    curveSegments: 1,
  });
  g.computeVertexNormals();
  return g;
}

function Ring({ w, h, b, depth, material, z = 0 }: { w: number; h: number; b: number; depth: number; material: THREE.Material; z?: number }) {
  const [top, side] = useMemo(() => [sideGeometry(w, b, depth), sideGeometry(h, b, depth)], [w, h, b, depth]);
  return (
    <group position-z={z}>
      <mesh geometry={top} position={[0, h / 2, 0]} material={material} castShadow />
      <mesh geometry={top} position={[0, -h / 2, 0]} rotation-z={Math.PI} material={material} castShadow />
      <mesh geometry={side} position={[-w / 2, 0, 0]} rotation-z={Math.PI / 2} material={material} castShadow />
      <mesh geometry={side} position={[w / 2, 0, 0]} rotation-z={-Math.PI / 2} material={material} castShadow />
    </group>
  );
}

/** Crop a texture like CSS object-fit: cover for a plane of the given aspect. */
export function useCover(src: THREE.Texture, aspect: number) {
  return useMemo(() => {
    const t = src.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    const im = t.image as { width: number; height: number } | undefined;
    const ia = im && im.height ? im.width / im.height : aspect;
    if (ia > aspect) {
      t.repeat.set(aspect / ia, 1);
      t.offset.set((1 - aspect / ia) / 2, 0);
    } else {
      t.repeat.set(1, ia / aspect);
      t.offset.set(0, (1 - ia / aspect) / 2);
    }
    t.anisotropy = 8;
    t.needsUpdate = true;
    return t;
  }, [src, aspect]);
}

export function Photo({ url, w, h }: { url: string; w: number; h: number }) {
  const raw = useTexture(url);
  const map = useCover(raw, w / h);
  return (
    <mesh>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={map} toneMapped={false} />
    </mesh>
  );
}

type Props = {
  url: string;
  w: number; // picture width
  h: number; // picture height
  moulding?: Moulding;
  mat?: string | null; // mat colour, or null for none
  matWidth?: number;
  glass?: boolean;
};

export default function Frame3D({ url, w, h, moulding = MOULDINGS[0], mat = "#fbf7ef", matWidth = 0.28, glass = true }: Props) {
  const m = mat ? matWidth : 0;
  const wi = w + 2 * m;
  const hi = h + 2 * m;
  const b = moulding.width;
  const wo = wi + 2 * b;
  const ho = hi + 2 * b;
  const d = moulding.depth;
  const lip = b * 0.36;

  const body = useMemo(
    () => new THREE.MeshStandardMaterial({ color: moulding.color, metalness: moulding.metalness, roughness: moulding.roughness }),
    [moulding]
  );
  const bead = useMemo(
    () => new THREE.MeshStandardMaterial({ color: moulding.bead, metalness: moulding.beadMetal, roughness: Math.max(0.18, moulding.roughness - 0.1) }),
    [moulding]
  );

  const inset = d * 0.3;

  return (
    <group>
      {/* backing board */}
      <mesh position-z={0.005} receiveShadow>
        <planeGeometry args={[wo - 0.02, ho - 0.02]} />
        <meshStandardMaterial color="#2a1a14" />
      </mesh>
      <Ring w={wo} h={ho} b={b} depth={d} material={body} />
      <Ring w={wi + 2 * lip} h={hi + 2 * lip} b={lip} depth={d * 1.3} material={bead} />
      {mat && (
        <group position-z={inset}>
          <mesh receiveShadow>
            <planeGeometry args={[wi, hi]} />
            <meshStandardMaterial color={mat} roughness={0.95} />
          </mesh>
          {/* bevel-cut edge of the mat */}
          <mesh position-z={0.003}>
            <planeGeometry args={[w + 0.035, h + 0.035]} />
            <meshStandardMaterial color="#fffdf7" roughness={0.9} />
          </mesh>
        </group>
      )}
      <group position-z={inset + 0.006}>
        <Photo url={url} w={w} h={h} />
      </group>
      {glass && (
        <mesh position-z={d * 0.95}>
          <planeGeometry args={[wi, hi]} />
          <meshPhysicalMaterial transparent opacity={0.07} roughness={0.05} metalness={0} clearcoat={1} color="#ffffff" depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}
