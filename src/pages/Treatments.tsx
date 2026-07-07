import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { buttonStyles } from "@/components/buttonStyles";
import { serviceCategories, services, type Service, type ServiceCategory } from "@/content/services";
import { imageUrl } from "@/lib/image";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const categoryImages: Record<ServiceCategory, string> = {
  Facial: imageUrl(
    "editorial beauty spa facial treatment close-up, warm ambient lighting, luxury skincare textures, soft shadows, high detail, no people",
    "landscape_4_3",
  ),
  Massage: imageUrl(
    "luxury spa massage room editorial photography, linen bed, candle glow, warm light, premium materials, no people",
    "landscape_4_3",
  ),
  Body: imageUrl(
    "luxury spa body scrub ritual still life, stone bowl, botanicals, linen textures, warm cinematic light, no people",
    "landscape_4_3",
  ),
  Beauty: imageUrl(
    "luxury manicure station editorial photography, neutral palette, brushed brass accents, soft daylight, no people",
    "landscape_4_3",
  ),
};

type Filter = ServiceCategory | "All";

export default function Treatments() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => {
    if (filter === "All") return services;
    return services.filter((s) => s.category === filter);
  }, [filter]);

  return (
    <div>
      <Section
        eyebrow="Treatments"
        title="Tailored rituals, premium finish."
        description="Choose a category, explore the details, and book when you’re ready. Pricing is available on request to keep each experience tailored."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Chip active={filter === "All"} onClick={() => setFilter("All")}>
            All
          </Chip>
          {serviceCategories.map((c) => (
            <Chip key={c} active={filter === c} onClick={() => setFilter(c)}>
              {c}
            </Chip>
          ))}
          <div className="ml-auto hidden items-center gap-2 text-xs tracking-[0.16em] text-[rgba(245,240,232,0.55)] md:flex">
            <span className="h-[1px] w-10 bg-white/15" />
            CURATED FOR CALM
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {visible.map((s, idx) => (
            <Reveal key={s.id} delayMs={idx * 60}>
              <ServiceCard
                service={s}
                open={openId === s.id}
                onToggle={() => setOpenId((id) => (id === s.id ? null : s.id))}
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow">
          <div>
            <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
              NEXT STEP
            </div>
            <div className="mt-2 font-display text-3xl leading-[0.95] md:text-4xl">
              Book your appointment.
            </div>
            <div className="mt-2 text-sm text-[rgba(245,240,232,0.72)]">
              Share your preferred service and time — we’ll craft the perfect session.
            </div>
          </div>
          <Link to="/contact" className={buttonStyles("primary")}>
            Book
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-xs tracking-[0.12em] transition-colors",
        active
          ? "border-[rgba(214,179,103,0.45)] bg-[rgba(214,179,103,0.12)] text-[rgb(var(--text))]"
          : "border-white/15 bg-white/5 text-[rgba(245,240,232,0.70)] hover:bg-white/10 hover:text-[rgb(var(--text))]",
      )}
    >
      {children}
    </button>
  );
}

function ServiceCard({
  service,
  open,
  onToggle,
}: {
  service: Service;
  open: boolean;
  onToggle: () => void;
}) {
  const image = categoryImages[service.category];

  return (
    <div className="overflow-hidden rounded-xl2 border border-white/10 bg-white/[0.03] shadow-glow">
      <button
        type="button"
        onClick={onToggle}
        className="group grid w-full gap-0 text-left md:grid-cols-[160px_1fr]"
        aria-expanded={open}
      >
        <div className="relative h-40 md:h-full">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "saturate(0.9) contrast(1.06)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/15" />
          <div className="absolute inset-0 opacity-[0.20] grain" />
          <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] tracking-[0.16em] text-[rgba(245,240,232,0.75)]">
            {service.category.toUpperCase()}
          </div>
        </div>

        <div className="p-6 md:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="font-display text-3xl leading-[0.95] md:text-4xl">
                {service.title}
              </div>
              <div className="mt-2 text-sm text-[rgba(245,240,232,0.70)]">
                {service.duration} · {service.priceNote}
              </div>
            </div>
            <div className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[rgb(var(--text))] transition-colors group-hover:bg-white/10">
              <Plus className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-45")} />
            </div>
          </div>

          <div className="mt-4 text-sm leading-relaxed text-[rgba(245,240,232,0.74)]">
            {service.description}
          </div>

          <div
            className={cn(
              "grid gap-4 overflow-hidden transition-[max-height,opacity] duration-500 ease-out",
              open ? "mt-5 max-h-[500px] opacity-100" : "mt-0 max-h-0 opacity-0",
            )}
          >
            <div className="grid gap-2">
              <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
                BENEFITS
              </div>
              <ul className="grid gap-2 text-sm text-[rgba(245,240,232,0.72)]">
                {service.benefits.map((b) => (
                  <li key={b} className="rounded-lg border border-white/10 bg-black/20 px-3 py-2">
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="/contact" className={buttonStyles("primary")}>
                Book this
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => window.scrollTo(0, 0)}
                className={buttonStyles("ghost")}
              >
                Back to top
              </button>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
