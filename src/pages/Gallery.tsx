import ImageWithOverlay from "@/components/ImageWithOverlay";
import Modal from "@/components/Modal";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { buttonStyles } from "@/components/buttonStyles";
import { galleryImages } from "@/content/gallery";
import { cn } from "@/lib/utils";
import { ArrowUpRight, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function Gallery() {
  const [openId, setOpenId] = useState<string | null>(null);
  const openItem = useMemo(
    () => galleryImages.find((g) => g.id === openId) ?? null,
    [openId],
  );

  return (
    <div>
      <Section
        eyebrow="Gallery"
        title="A visual story of calm."
        description="Layered light, warm textures, and editorial composition — a premium atmosphere designed to slow you down."
      >
        <div className="grid gap-5 md:grid-cols-12">
          {galleryImages.map((img, idx) => (
            <Reveal
              key={img.id}
              delayMs={idx * 50}
              className={cn(
                "md:col-span-4",
                idx % 7 === 0 && "md:col-span-7",
                idx % 7 === 3 && "md:col-span-5",
              )}
            >
              <ParallaxTile
                src={img.src}
                alt={img.alt}
                caption={img.caption}
                onClick={() => setOpenId(img.id)}
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow">
          <div>
            <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
              YOUR NEXT VISIT
            </div>
            <div className="mt-2 font-display text-3xl leading-[0.95] md:text-4xl">
              Step into the ritual.
            </div>
            <div className="mt-2 text-sm text-[rgba(245,240,232,0.72)]">
              Explore treatments and book when you’re ready.
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/treatments" className={buttonStyles("secondary")}>
              Treatments
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className={buttonStyles("primary")}>
              Book
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      <Modal open={!!openItem} onClose={() => setOpenId(null)}>
        {openItem && (
          <div className="relative overflow-hidden rounded-xl2 border border-white/10 bg-[rgb(var(--surface))] shadow-luxe">
            <button
              type="button"
              onClick={() => setOpenId(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[rgb(var(--text))] transition-colors hover:bg-white/10"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
            <ImageWithOverlay
              src={openItem.src}
              alt={openItem.alt}
              className="h-[62vh] w-full rounded-none border-none shadow-none"
              imgClassName="h-full w-full"
              overlayClassName="opacity-[0.18]"
              priority
            />
            <div className="border-t border-white/10 p-6">
              <div className="font-display text-3xl leading-[0.95]">
                {openItem.caption}
              </div>
              <div className="mt-2 text-sm text-[rgba(245,240,232,0.72)]">
                {openItem.alt}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function ParallaxTile({
  src,
  alt,
  caption,
  onClick,
}: {
  src: string;
  alt: string;
  caption: string;
  onClick: () => void;
}) {
  const { ref, progress, prefersReducedMotion } = useScrollProgress<HTMLButtonElement>({
    startOffset: 0.2,
    endOffset: 0.95,
  });

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className="group relative w-full overflow-hidden rounded-xl2 border border-white/10 bg-white/[0.03] shadow-glow"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: prefersReducedMotion
            ? undefined
            : `translate3d(0, ${Math.round((progress - 0.5) * 26)}px, 0) scale(1.08)`,
          filter: "saturate(0.92) contrast(1.05)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
      <div className="absolute inset-0 opacity-[0.20] grain" />
      <div className="relative flex h-[320px] flex-col justify-end p-6 md:h-[360px]">
        <div className="text-left">
          <div className="font-display text-3xl leading-[0.95] transition-transform duration-500 group-hover:-translate-y-0.5">
            {caption}
          </div>
          <div className="mt-2 text-sm text-[rgba(245,240,232,0.72)]">
            {alt}
          </div>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] tracking-[0.16em] text-[rgba(245,240,232,0.72)] transition-colors group-hover:bg-white/10">
            OPEN
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </button>
  );
}

