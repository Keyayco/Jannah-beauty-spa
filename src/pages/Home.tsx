import ImageWithOverlay from "@/components/ImageWithOverlay";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import { buttonStyles } from "@/components/buttonStyles";
import { galleryImages, heroImage } from "@/content/gallery";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Gem, Leaf, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import type { ReactNode } from "react";

export default function Home() {
  const { ref: heroRef, progress } = useScrollProgress<HTMLDivElement>({
    startOffset: 0.0,
    endOffset: 1.0,
  });

  return (
    <div>
      <section ref={heroRef} className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translate3d(0, ${Math.round(progress * 22)}px, 0) scale(1.06)`,
            filter: "saturate(0.9) contrast(1.05)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-[rgb(var(--bg))]" />
        <div className="absolute inset-0 opacity-[0.22] grain" />

        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 md:pb-28 md:pt-24">
          <div className="grid items-end gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] tracking-[0.18em] text-[rgba(245,240,232,0.72)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[rgba(214,179,103,0.85)]" />
                  BRYANSTON · SANDTON
                </div>
              </Reveal>

              <Reveal delayMs={120}>
                <h1 className="mt-6 text-balance font-display text-6xl leading-[0.86] tracking-[-0.02em] md:text-7xl">
                  Premium beauty rituals,
                  <span className="block text-[rgba(245,240,232,0.80)]">
                    paced like a breath.
                  </span>
                </h1>
              </Reveal>

              <Reveal delayMs={220}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[rgba(245,240,232,0.78)] md:text-lg">
                  Jannah Beauty Spa is a calm, editorial space in Bryanston — crafted for
                  glow, ease, and quiet confidence.
                </p>
              </Reveal>

              <Reveal delayMs={320}>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link to="/contact" className={buttonStyles("primary")}>
                    Book an appointment
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a href={`tel:${site.phoneTel}`} className={buttonStyles("secondary")}>
                    Call {site.phoneDisplay}
                  </a>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonStyles("ghost")}
                  >
                    Open in Maps
                  </a>
                </div>
              </Reveal>

              <Reveal delayMs={420}>
                <div className="mt-10 grid gap-2 text-sm text-[rgba(245,240,232,0.72)]">
                  <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.52)]">
                    LOCATION
                  </div>
                  <div>{site.addressLines[0]}</div>
                  <div>{site.addressLines[1]}</div>
                </div>
              </Reveal>
            </div>

            <div className="md:col-span-5">
              <Reveal delayMs={180} y={26}>
                <div className="relative">
                  <ImageWithOverlay
                    src={galleryImages[0]?.src ?? heroImage}
                    alt="Spa ambience"
                    className="h-[420px] md:h-[520px]"
                    priority
                  />
                  <div className="pointer-events-none absolute -left-10 bottom-10 hidden w-[220px] rounded-xl2 border border-white/10 bg-white/[0.03] p-4 shadow-luxe md:block">
                    <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
                      SIGNATURE
                    </div>
                    <div className="mt-2 font-display text-2xl leading-[0.95]">
                      Glow Facial
                    </div>
                    <div className="mt-2 text-sm leading-relaxed text-[rgba(245,240,232,0.70)]">
                      Refine texture. Calm the nervous system. Leave luminous.
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="The Experience"
        title="Luxury, without excess."
        description="Every detail is deliberate: warm light, quiet textures, and treatments designed to leave a lasting calm."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Highlight
            icon={<Sparkles className="h-5 w-5" />}
            title="Skin-first glow"
            desc="Refining facials and finishes that elevate your natural features."
          />
          <Highlight
            icon={<Leaf className="h-5 w-5" />}
            title="Slow wellness"
            desc="A pace that restores — breathing room built into every ritual."
          />
          <Highlight
            icon={<Gem className="h-5 w-5" />}
            title="Premium details"
            desc="Layered ambience, clean lines, and a warm, editorial atmosphere."
          />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow md:p-8">
              <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
                SIGNATURE RITUAL
              </div>
              <div className="mt-3 font-display text-4xl leading-[0.92] md:text-5xl">
                The Bryanston Reset
              </div>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[rgba(245,240,232,0.78)] md:text-lg">
                A curated pairing: restorative massage + glow-focused facial techniques,
                designed to soften tension and refine radiance.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/treatments" className={buttonStyles("primary")}>
                  Explore treatments
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link to="/gallery" className={buttonStyles("secondary")}>
                  View gallery
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={140} className="md:col-span-5">
            <ImageWithOverlay
              src={galleryImages[8]?.src ?? heroImage}
              alt="Candle glow detail"
              className="h-[320px] md:h-full"
            />
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="Atmosphere"
        title="Layered calm, cinematic light."
        description="A visual story that moves with you — subtle parallax, soft reveals, and editorial composition."
      >
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <ImageWithOverlay
              src={galleryImages[3]?.src ?? heroImage}
              alt="Spa corridor"
              className="h-[380px] md:h-[520px]"
              overlayClassName="opacity-[0.28]"
            />
          </Reveal>
          <Reveal delayMs={140} className="md:col-span-5">
            <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow md:p-8">
              <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
                WHY CLIENTS RETURN
              </div>
              <ul className="mt-5 grid gap-4 text-sm leading-relaxed text-[rgba(245,240,232,0.75)]">
                <li className="rounded-lg border border-white/10 bg-black/20 p-4">
                  A refined, quiet space in the heart of Bryanston.
                </li>
                <li className="rounded-lg border border-white/10 bg-black/20 p-4">
                  Treatments tailored to your skin, stress levels, and schedule.
                </li>
                <li className="rounded-lg border border-white/10 bg-black/20 p-4">
                  Premium finishes and a pace that feels unhurried.
                </li>
              </ul>

              <div className="mt-7">
                <Link to="/about" className={buttonStyles("secondary")}>
                  Read the story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Proof" title="Words that feel like a deep exhale.">
        <Reveal>
          <TestimonialCarousel />
        </Reveal>
      </Section>

      <section className="relative overflow-hidden border-t border-white/10 py-16 md:py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 opacity-[0.16] grain" />
          <div className="absolute -left-56 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[rgba(214,179,103,0.12)] blur-[90px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-8 rounded-xl2 border border-white/10 bg-white/[0.03] p-8 shadow-glow md:grid-cols-12 md:p-10">
            <div className="md:col-span-8">
              <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
                READY WHEN YOU ARE
              </div>
              <div className="mt-3 font-display text-4xl leading-[0.92] md:text-5xl">
                Book your next ritual.
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[rgba(245,240,232,0.76)] md:text-base">
                Visit us in the shopping center at 18 Sloane St, Bryanston — or call to
                reserve your time.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
              <Link to="/contact" className={buttonStyles("primary")}>
                Book
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${site.phoneTel}`} className={buttonStyles("secondary")}>
                Call
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Highlight({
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
      <div className="group relative h-full overflow-hidden rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow transition-[transform,background-color,border-color] duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]">
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[rgba(214,179,103,0.14)] blur-[60px]" />
        </div>
        <div className="relative">
          <div className={cn("inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[rgba(214,179,103,0.95)]")}>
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
