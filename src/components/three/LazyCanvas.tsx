"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { useInView } from "framer-motion";
import { useRef } from "react";

/** Mounts the WebGL canvas when it nears the viewport and pauses it when it leaves. */
export default function LazyCanvas({ className, ...props }: CanvasProps & { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { margin: "300px 0px" });
  const mounted = useInView(ref, { margin: "300px 0px", once: true });
  return (
    <div ref={ref} className={className}>
      {mounted && <Canvas frameloop={near ? "always" : "never"} {...props} />}
    </div>
  );
}
