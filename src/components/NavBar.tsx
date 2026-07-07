import { cn } from "@/lib/utils";
import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { buttonStyles } from "@/components/buttonStyles";
import { site } from "@/content/site";

const links = [
  { to: "/", label: "Home" },
  { to: "/treatments", label: "Treatments" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function NavBar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const shellClass = useMemo(
    () =>
      cn(
        "fixed left-0 right-0 top-0 z-50",
        "bg-[rgba(18,16,14,0.56)] backdrop-blur-xl",
        "border-b border-white/10",
      ),
    [],
  );

  return (
    <header className={shellClass}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink
          to="/"
          className="group inline-flex items-baseline gap-3"
          aria-label={`${site.name} home`}
        >
          <span className="font-display text-2xl leading-none">
            Jannah
          </span>
          <span className="hidden text-[11px] font-medium tracking-[0.22em] text-[rgba(245,240,232,0.62)] md:inline">
            BEAUTY SPA
          </span>
          <span className="ml-1 h-[1px] w-10 bg-[rgba(214,179,103,0.55)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "text-sm tracking-[0.06em] transition-colors duration-300",
                  isActive ? "text-[rgb(var(--text))]" : "text-[rgba(245,240,232,0.62)] hover:text-[rgba(245,240,232,0.88)]",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phoneTel}`}
            className={cn(buttonStyles("secondary"), "hidden md:inline-flex")}
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <NavLink to="/contact" className={cn(buttonStyles("primary"), "hidden md:inline-flex")}>
            Book
          </NavLink>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 p-2.5 text-[rgb(var(--text))] transition-colors hover:bg-white/10 md:hidden",
            )}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden",
          open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0",
          "overflow-hidden transition-[max-height,opacity] duration-500 ease-out",
        )}
      >
        <div className="mx-auto max-w-6xl px-6 pb-6">
          <div className="grid gap-2 rounded-xl2 border border-white/10 bg-white/[0.03] p-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-3 py-2 text-sm tracking-[0.06em] transition-colors",
                    isActive ? "bg-white/10 text-[rgb(var(--text))]" : "text-[rgba(245,240,232,0.7)] hover:bg-white/10 hover:text-[rgb(var(--text))]",
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}

            <div className="mt-2 grid gap-2 pt-2">
              <a href={`tel:${site.phoneTel}`} className={buttonStyles("secondary")}>
                <Phone className="h-4 w-4" />
                Call {site.phoneDisplay}
              </a>
              <NavLink to="/contact" className={buttonStyles("primary")}>
                Book an appointment
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

