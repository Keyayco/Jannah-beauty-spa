import { useEffect, useMemo, useRef, useState } from "react";

type Options = {
  rootMargin?: string;
  threshold?: number;
  once?: boolean;
};

export function useInView<T extends HTMLElement>({
  rootMargin = "0px 0px -12% 0px",
  threshold = 0.08,
  once = true,
}: Options = {}) {
  const [isInView, setIsInView] = useState(false);
  const elementRef = useRef<T | null>(null);

  const options = useMemo(
    () => ({ rootMargin, threshold }),
    [rootMargin, threshold],
  );

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) obs.disconnect();
        } else if (!once) {
          setIsInView(false);
        }
      },
      options,
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [once, options]);

  return { ref: elementRef, isInView };
}

