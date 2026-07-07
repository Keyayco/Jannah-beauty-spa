import { buttonStyles } from "@/components/buttonStyles";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Check, Clipboard, Send } from "lucide-react";
import { useMemo, useState } from "react";
import type { ReactNode } from "react";

type FormState = {
  name: string;
  phone: string;
  email: string;
  serviceId: string;
  datePreference: string;
  message: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  email: "",
  serviceId: services[0]?.id ?? "",
  datePreference: "",
  message: "",
};

export default function BookingForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const selectedService = useMemo(
    () => services.find((s) => s.id === form.serviceId)?.title ?? "A treatment",
    [form.serviceId],
  );

  const bookingMessage = useMemo(() => {
    const lines = [
      `Hi ${site.name},`,
      "",
      "I'd like to request a booking:",
      `• Service: ${selectedService}`,
      form.datePreference ? `• Preferred date/time: ${form.datePreference}` : null,
      form.name ? `• Name: ${form.name}` : null,
      form.phone ? `• Phone: ${form.phone}` : null,
      form.email ? `• Email: ${form.email}` : null,
      form.message ? "" : null,
      form.message ? form.message : null,
      "",
      "Thank you.",
    ].filter(Boolean) as string[];

    return lines.join("\n");
  }, [form, selectedService]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      const el = document.createElement("textarea");
      el.value = bookingMessage;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    }
  };

  return (
    <div className="rounded-xl2 border border-white/10 bg-white/[0.03] p-6 shadow-glow md:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
            BOOKING REQUEST
          </div>
          <div className="mt-2 font-display text-4xl leading-[0.92] md:text-5xl">
            Tell us what you want.
          </div>
        </div>
        <div className="hidden items-center gap-2 text-xs tracking-[0.16em] text-[rgba(245,240,232,0.55)] md:flex">
          <span className="h-[1px] w-10 bg-white/15" />
          PREMIUM CARE
        </div>
      </div>

      <form
        className="mt-8 grid gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Name">
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className={inputClass}
              placeholder="Your name"
              autoComplete="name"
            />
          </Field>
          <Field label="Phone">
            <input
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className={inputClass}
              placeholder="Your phone number"
              autoComplete="tel"
            />
          </Field>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Email (optional)">
            <input
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className={inputClass}
              placeholder="you@example.com"
              autoComplete="email"
            />
          </Field>

          <Field label="Preferred date/time (optional)">
            <input
              value={form.datePreference}
              onChange={(e) => setForm((f) => ({ ...f, datePreference: e.target.value }))}
              className={inputClass}
              placeholder="e.g. Friday 14:00"
            />
          </Field>
        </div>

        <Field label="Service">
          <select
            value={form.serviceId}
            onChange={(e) => setForm((f) => ({ ...f, serviceId: e.target.value }))}
            className={inputClass}
          >
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title} · {s.duration}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Message (optional)">
          <textarea
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className={cn(inputClass, "min-h-[120px] resize-y")}
            placeholder="Anything we should know? Pressure preference, skin concerns, etc."
          />
        </Field>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button type="submit" className={buttonStyles("primary")}>
            Generate message
            <Send className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setForm(initial);
              setSubmitted(false);
            }}
            className={buttonStyles("secondary")}
          >
            Reset
          </button>
        </div>
      </form>

      <div
        className={cn(
          "mt-7 overflow-hidden rounded-xl2 border border-white/10 bg-black/30 transition-[max-height,opacity] duration-500 ease-out",
          submitted ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
              COPY & SHARE
            </div>
            <button type="button" onClick={copy} className={buttonStyles("secondary")}>
              {copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}
              {copied ? "Copied" : "Copy message"}
            </button>
          </div>
          <pre className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[rgba(245,240,232,0.78)]">
            {bookingMessage}
          </pre>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`tel:${site.phoneTel}`} className={buttonStyles("primary")}>
              Call to confirm
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonStyles("ghost")}
            >
              Open Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="text-[11px] font-medium tracking-[0.18em] text-[rgba(245,240,232,0.55)]">
        {label.toUpperCase()}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-xl2 border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[rgb(var(--text))] outline-none transition-colors placeholder:text-[rgba(245,240,232,0.42)] focus:border-[rgba(214,179,103,0.45)] focus:bg-white/[0.05]";
