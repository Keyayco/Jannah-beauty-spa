import { useEffect, useMemo, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Point = { x: number; y: number };

export default function CursorHalo() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [point, setPoint] = useState<Point>({ x: -999, y: -999 });
  const [active, setActive] = useState(false);

  const isFinePointer = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: fine)").matches;
  }, []);

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPoint({ x: e.clientX, y: e.clientY }));
    };
    const onEnter = () => setActive(true);
    const onLeave = () => setActive(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseenter", onEnter);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [isFinePointer, prefersReducedMotion]);

  if (!isFinePointer || prefersReducedMotion) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block"
      style={{
        opacity: active ? 1 : 0,
        transition: "opacity 400ms ease",
      }}
    >
      <div
        className="absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{
          left: point.x,
          top: point.y,
          background:
            "radial-gradient(circle at 30% 30%, rgba(214,179,103,0.22), rgba(214,204,191,0.10), transparent 65%)",
        }}
      />
      <div
        className="absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: point.x,
          top: point.y,
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.12), 0 0 0 6px rgba(214,179,103,0.06)",
        }}
      />
    </div>
  );
}

