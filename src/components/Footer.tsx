import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      <div className="pointer-events-none absolute inset-0 opacity-[0.18] grain" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="font-display text-3xl leading-none">Jannah</div>
          <div className="mt-3 max-w-sm text-sm leading-relaxed text-[rgba(245,240,232,0.70)]">
            Premium beauty rituals in Bryanston — calm, precise, and intentionally paced.
          </div>
        </div>

        <div className="grid gap-2 text-sm text-[rgba(245,240,232,0.70)]">
          <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
            LOCATION
          </div>
          <div>{site.addressLines[0]}</div>
          <div>{site.addressLines[1]}</div>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs tracking-[0.08em] text-[rgb(var(--text))] transition-colors hover:bg-white/10"
          >
            Open in Maps
          </a>
        </div>

        <div className="grid gap-2 text-sm text-[rgba(245,240,232,0.70)] md:justify-self-end">
          <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
            QUICK LINKS
          </div>
          <NavLink className={cn("hover:text-[rgb(var(--text))]")} to="/treatments">
            Treatments
          </NavLink>
          <NavLink className={cn("hover:text-[rgb(var(--text))]")} to="/gallery">
            Gallery
          </NavLink>
          <NavLink className={cn("hover:text-[rgb(var(--text))]")} to="/contact">
            Contact & Book
          </NavLink>

          <div className="mt-4 text-[11px] tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
            CALL
          </div>
          <a
            href={`tel:${site.phoneTel}`}
            className="font-medium tracking-[0.06em] text-[rgb(var(--text))] hover:opacity-80"
          >
            {site.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-[rgba(245,240,232,0.55)] md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
          <div className="tracking-[0.16em]">DESIGNED FOR A PREMIUM EXPERIENCE</div>
        </div>
      </div>
    </footer>
  );
}

