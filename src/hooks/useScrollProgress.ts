import { useEffect, useMemo, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Options = {
  startOffset?: number;
  endOffset?: number;
};

export function useScrollProgress<T extends HTMLElement>({
  startOffset = 0.15,
  endOffset = 0.85,
}: Options = {}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);

  const clamp = useMemo(
    () => (value: number) => Math.min(1, Math.max(0, value)),
    [],
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const start = vh * startOffset;
        const end = vh * endOffset;
        const raw = (start - rect.top) / (end - start);
        setProgress(clamp(raw));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [clamp, endOffset, prefersReducedMotion, startOffset]);

  return { ref, progress, prefersReducedMotion };
}

