import CursorHalo from "@/components/CursorHalo";
import Footer from "@/components/Footer";
import NavBar from "@/components/NavBar";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = {
  children: ReactNode;
};

export default function AppShell({ children }: Props) {
  const location = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="min-h-screen">
      <CursorHalo />
      <NavBar />
      <main className="pt-[76px]">
        <PageTransition
          key={location.pathname}
          prefersReducedMotion={prefersReducedMotion}
        >
          {children}
        </PageTransition>
      </main>
      <Footer />
    </div>
  );
}

function PageTransition({
  children,
  prefersReducedMotion,
}: {
  children: ReactNode;
  prefersReducedMotion: boolean;
}) {
  const [enter, setEnter] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setEnter(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className={cn(
        prefersReducedMotion
          ? ""
          : "transition-[opacity,transform,filter] duration-[850ms] ease-[cubic-bezier(.2,.9,.2,1)]",
      )}
      style={
        prefersReducedMotion
          ? undefined
          : {
              opacity: enter ? 1 : 0,
              transform: enter ? "translate3d(0,0,0)" : "translate3d(0,18px,0)",
              filter: enter ? "blur(0px)" : "blur(8px)",
            }
      }
    >
      {children}
    </div>
  );
}
