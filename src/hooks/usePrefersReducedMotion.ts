import { useEffect, useState } from "react";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(media.matches);
    set();
    media.addEventListener("change", set);
    return () => media.removeEventListener("change", set);
  }, []);

  return reduced;
}

