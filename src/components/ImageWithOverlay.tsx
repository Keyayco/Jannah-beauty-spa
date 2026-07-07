import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  overlayClassName?: string;
  priority?: boolean;
};

export default function ImageWithOverlay({
  src,
  alt,
  className,
  imgClassName,
  overlayClassName,
  priority,
}: Props) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl2 border border-white/10 bg-[rgba(255,255,255,0.02)] shadow-glow",
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className={cn(
          "h-full w-full object-cover saturate-[0.92] contrast-[1.03]",
          imgClassName,
        )}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/10" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(214,179,103,0.20),transparent_55%)] mix-blend-screen opacity-70" />
      <div className={cn("pointer-events-none absolute inset-0 opacity-[0.22] grain", overlayClassName)} />
    </div>
  );
}

