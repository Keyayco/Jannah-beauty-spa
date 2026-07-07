import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  y?: number;
};

export default function Reveal({ children, className, delayMs = 0, y = 18 }: Props) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, isInView } = useInView<HTMLDivElement>({ once: true });

  return (
    <div
      ref={ref}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transitionDelay: `${delayMs}ms`,
              transform: isInView ? "translate3d(0,0,0)" : `translate3d(0,${y}px,0)`,
              opacity: isInView ? 1 : 0,
            }
      }
      className={cn(
        prefersReducedMotion
          ? ""
          : "transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(.2,.9,.2,1)] will-change-transform",
        className,
      )}
    >
      {children}
    </div>
  );
}

