"use client";

// Use Unsplash's and Pexels' own CDNs to resize photos instead of routing
// every image through the Next.js optimizer (one network hop instead of two).
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/") || src.startsWith("https://images.pexels.com/")) {
    const u = new URL(src);
    u.searchParams.set("w", String(width));
    if (src.includes("unsplash")) {
      u.searchParams.set("q", String(quality ?? 75));
      u.searchParams.set("auto", "format");
    } else {
      u.searchParams.set("auto", "compress");
    }
    return u.toString();
  }
  return src;
}
