import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

export function buttonStyles(variant: Variant = "primary") {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-[0.04em] transition-[transform,box-shadow,background-color,color,border-color] duration-300 ease-out active:scale-[0.98]";

  if (variant === "primary") {
    return cn(
      base,
      "bg-[rgba(214,179,103,0.95)] text-black shadow-[0_18px_50px_rgba(0,0,0,0.55)] hover:bg-[rgba(214,179,103,1)] hover:shadow-[0_22px_70px_rgba(0,0,0,0.65)]",
    );
  }

  if (variant === "secondary") {
    return cn(
      base,
      "border border-white/20 bg-white/5 text-[rgb(var(--text))] hover:border-white/35 hover:bg-white/10",
    );
  }

  return cn(
    base,
    "text-[rgb(var(--text))] hover:bg-white/10 border border-transparent hover:border-white/20",
  );
}

