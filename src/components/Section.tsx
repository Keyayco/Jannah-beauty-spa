import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  innerClassName?: string;
};

export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  innerClassName,
}: Props) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden border-t border-white/10 py-16 md:py-24",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-[0.16] grain" />
        <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[rgba(214,179,103,0.12)] blur-[70px]" />
        <div className="absolute -right-56 bottom-0 h-[520px] w-[520px] rounded-full bg-[rgba(214,204,191,0.10)] blur-[90px]" />
      </div>

      <div className={cn("relative mx-auto w-full max-w-6xl px-6", innerClassName)}>
        {(eyebrow || title || description) && (
          <header className="mb-10 md:mb-12">
            {eyebrow && (
              <div className="text-[11px] font-medium tracking-[0.18em] text-[rgb(var(--muted))]">
                {eyebrow.toUpperCase()}
              </div>
            )}
            {title && (
              <h2 className="mt-3 font-display text-4xl leading-[0.92] tracking-[-0.01em] md:text-6xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[rgba(245,240,232,0.78)] md:text-lg">
                {description}
              </p>
            )}
          </header>
        )}

        {children}
      </div>
    </section>
  );
}
