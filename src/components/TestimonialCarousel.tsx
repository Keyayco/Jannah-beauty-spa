import { testimonials } from "@/content/testimonials";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

export default function TestimonialCarousel({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;

  const current = useMemo(() => testimonials[index % count], [count, index]);

  return (
    <div
      className={cn(
        "rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow md:p-8",
        className,
      )}
      role="region"
      aria-label="Testimonials"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
            TESTIMONIAL
          </div>
          <div className="mt-3 font-display text-3xl leading-[0.95] md:text-4xl">
            “{current.quote}”
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[rgba(245,240,232,0.75)]">
            <span className="font-medium text-[rgb(var(--text))]">{current.name}</span>
            <span className="h-[1px] w-6 bg-white/20" />
            <span>{current.context}</span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => setIndex((i) => (i - 1 + count) % count)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[rgb(var(--text))] transition-colors hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => setIndex((i) => (i + 1) % count)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[rgb(var(--text))] transition-colors hover:bg-white/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2">
        {testimonials.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              i === index ? "bg-[rgba(214,179,103,0.85)]" : "bg-white/10 hover:bg-white/20",
            )}
          />
        ))}
      </div>
    </div>
  );
}

