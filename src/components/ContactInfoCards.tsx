import { buttonStyles } from "@/components/buttonStyles";
import { site } from "@/content/site";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";

export default function ContactInfoCards() {
  return (
    <div className="grid gap-4">
      <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow">
        <div className="flex items-start gap-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[rgba(214,179,103,0.95)]">
            <Phone className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
              PHONE
            </div>
            <a
              href={`tel:${site.phoneTel}`}
              className="mt-2 block font-display text-3xl leading-[0.95] hover:opacity-80"
            >
              {site.phoneDisplay}
            </a>
            <div className="mt-3">
              <a href={`tel:${site.phoneTel}`} className={buttonStyles("primary")}>
                Call now
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow">
        <div className="flex items-start gap-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[rgba(214,179,103,0.95)]">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
              LOCATION
            </div>
            <div className="mt-2 text-sm text-[rgba(245,240,232,0.74)]">
              {site.addressLines[0]}
            </div>
            <div className="mt-1 text-sm text-[rgba(245,240,232,0.74)]">
              {site.addressLines[1]}
            </div>
            <div className="mt-3">
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles("secondary")}
              >
                Open in Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow">
        <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
          NOTE
        </div>
        <div className="mt-3 text-sm leading-relaxed text-[rgba(245,240,232,0.74)]">
          This website is GitHub Pages–friendly (no backend). Use the booking form to
          generate a message you can copy and share, or call us directly.
        </div>
      </div>
    </div>
  );
}

