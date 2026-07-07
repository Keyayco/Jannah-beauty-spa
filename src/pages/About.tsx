import ImageWithOverlay from "@/components/ImageWithOverlay";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { buttonStyles } from "@/components/buttonStyles";
import { galleryImages, heroImage } from "@/content/gallery";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Heart, Shield, Waves } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export default function About() {
  return (
    <div>
      <Section
        eyebrow="About"
        title="A spa designed like a magazine."
        description="Jannah is built on calm precision — a premium space where beauty and wellness are treated as a ritual, not a rush."
      >
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-7 shadow-glow md:p-10">
              <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
                OUR PHILOSOPHY
              </div>
              <div className="mt-3 font-display text-4xl leading-[0.92] md:text-5xl">
                Soft light. Clean lines. Intentional care.
              </div>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[rgba(245,240,232,0.78)] md:text-lg">
                From the scent and textures to the tempo of each treatment, everything is
                designed to help you slow down — and leave with visible results.
              </p>

              <div className="mt-8 grid gap-3 text-sm text-[rgba(245,240,232,0.74)]">
                <div className="rounded-lg border border-white/10 bg-black/20 p-4">
                  A premium experience that feels warm and human.
                </div>
                <div className="rounded-lg border border-white/10 bg-black/20 p-4">
                  Tailored treatments, based on you — not a template.
                </div>
                <div className="rounded-lg border border-white/10 bg-black/20 p-4">
                  Editorial calm: refined, minimal, quietly luxurious.
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={140} className="md:col-span-5">
            <ImageWithOverlay
              src={galleryImages[7]?.src ?? heroImage}
              alt="Spa lounge"
              className="h-[420px] md:h-full"
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <ValueCard
            icon={<Waves className="h-5 w-5" />}
            title="Pace"
            desc="Unhurried treatments designed to calm your system and refine results."
          />
          <ValueCard
            icon={<Shield className="h-5 w-5" />}
            title="Precision"
            desc="Clean technique, careful details, and a finish that feels elevated."
          />
          <ValueCard
            icon={<Heart className="h-5 w-5" />}
            title="Warmth"
            desc="Luxury that still feels welcoming — because comfort is part of beauty."
          />
        </div>
      </Section>

      <Section
        eyebrow="Location"
        title="In the heart of Bryanston."
        description="Find us at the shopping center on 18 Sloane St — an easy stop for a reset between days."
      >
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <ImageWithOverlay
              src={galleryImages[11]?.src ?? heroImage}
              alt="Reception"
              className="h-[360px] md:h-[460px]"
              overlayClassName="opacity-[0.26]"
            />
          </Reveal>
          <Reveal delayMs={140} className="md:col-span-6">
            <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-7 shadow-glow md:p-10">
              <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
                VISIT
              </div>
              <div className="mt-3 font-display text-4xl leading-[0.92] md:text-5xl">
                {site.addressLines[0]}
              </div>
              <div className="mt-4 text-base leading-relaxed text-[rgba(245,240,232,0.78)] md:text-lg">
                {site.addressLines[1]}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles("secondary")}
                >
                  Open in Maps
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link to="/contact" className={buttonStyles("primary")}>
                  Book
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
}

function ValueCard({
  icon,
  title,
  desc,
}: {
  icon: ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Reveal className="h-full">
      <div className="group relative h-full overflow-hidden rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow transition-[transform,border-color,background-color] duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]">
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[rgba(214,179,103,0.12)] blur-[70px]" />
        </div>
        <div className="relative">
          <div
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[rgba(214,179,103,0.95)]",
            )}
          >
            {icon}
          </div>
          <div className="mt-4 font-display text-3xl leading-[0.92]">{title}</div>
          <div className="mt-3 text-sm leading-relaxed text-[rgba(245,240,232,0.72)]">
            {desc}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
