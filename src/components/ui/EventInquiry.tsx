"use client";
import { useEffect, useMemo, useState } from "react";
import { X, Check, Copy, Pencil } from "lucide-react";
import { useModal } from "@/hooks/useModal";
import { eventTypes, beverageOptions, guestRanges } from "@/content/events";
import { brand } from "@/content/brand";
import { copyText, cx } from "@/lib/utilities";

interface Form {
  name: string;
  phone: string;
  type: string;
  date: string;
  city: string;
  guests: string;
  drinks: string[];
  notes: string;
}
const EMPTY: Form = { name: "", phone: "", type: "", date: "", city: "Karachi", guests: "", drinks: [], notes: "" };
type Errors = Partial<Record<keyof Form, string>>;

const today = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

function validate(f: Form): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Enter your name.";
  const digits = f.phone.replace(/\D/g, "");
  if (!digits) e.phone = "Enter a contact number.";
  else if (digits.length < 10 || digits.length > 15) e.phone = "Enter a number with 10 to 15 digits, for example 0300 1234567.";
  if (!f.type) e.type = "Choose the type of event.";
  if (!f.date) e.date = "Choose your event date.";
  else if (f.date < today()) e.date = "Choose a date from today onwards.";
  if (!f.city.trim()) e.city = "Enter the city.";
  if (!f.guests) e.guests = "Choose an approximate guest count.";
  return e;
}

export function EventInquiry({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useModal<HTMLDivElement>(open, onClose);
  const [f, setF] = useState<Form>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({});
  const [step, setStep] = useState<"form" | "preview">("form");
  const [status, setStatus] = useState("");
  const errors = useMemo(() => validate(f), [f]);
  const show = (k: keyof Form) => (touched[k] ? errors[k] : undefined);

  useEffect(() => {
    if (open) { setStep("form"); setStatus(""); }
  }, [open]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const blur = (k: keyof Form) => () => setTouched((t) => ({ ...t, [k]: true }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, phone: true, type: true, date: true, city: true, guests: true });
    const keys = Object.keys(errors) as (keyof Form)[];
    if (keys.length) {
      const first = ref.current?.querySelector<HTMLElement>(`[data-field="${keys[0]}"]`);
      first?.focus();
      setStatus(`Please fix ${keys.length} ${keys.length === 1 ? "field" : "fields"} before previewing.`);
      return;
    }
    setStatus("");
    setStep("preview");
    requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>(".inq-preview-title")?.focus());
  };

  const prettyDate = f.date ? new Date(f.date + "T00:00:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "";
  const message = [
    `Hi Y × GuiltFree! I'd love to bring Y to my event.`,
    ``,
    `Name: ${f.name.trim()}`,
    `Contact: ${f.phone.trim()}`,
    `Event: ${f.type}`,
    `Date: ${prettyDate}`,
    `City: ${f.city.trim()}`,
    `Guests: ${f.guests}`,
    f.drinks.length ? `Drinks: ${f.drinks.join(", ")}` : null,
    f.notes.trim() ? `Notes: ${f.notes.trim()}` : null,
  ].filter((l) => l !== null).join("\n");

  const copy = async () => {
    const ok = await copyText(message);
    setStatus(ok ? "Inquiry copied. Paste it into a message to the café." : "Couldn't copy. Select the text above and copy it manually.");
  };

  const err = (k: keyof Form) => show(k) && <p className="field-err" id={`err-${k}`}>{show(k)}</p>;
  const aria = (k: keyof Form) => ({ "aria-invalid": !!show(k), "aria-describedby": show(k) ? `err-${k}` : undefined, "data-field": k });

  return (
    <div className={cx("drawer-wrap", open && "is-open")} hidden={!open}>
      <div className="drawer-scrim" onClick={onClose} aria-hidden />
      <div ref={ref} className="drawer" role="dialog" aria-modal="true" aria-labelledby="inq-title">
        <header className="drawer-head">
          <div>
            <h2 id="inq-title" className="drawer-title">Plan your event</h2>
            <p className="drawer-sub">Tell us about the day. You&apos;ll see a preview before anything leaves this page.</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close event inquiry" data-autofocus>
            <X size={24} aria-hidden />
          </button>
        </header>

        {step === "form" ? (
          <form className="inq-form" onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="inq-name">Your name</label>
              <input id="inq-name" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} onBlur={blur("name")} {...aria("name")} />
              {err("name")}
            </div>
            <div className="field">
              <label htmlFor="inq-phone">Contact number</label>
              <input id="inq-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="0300 1234567" value={f.phone} onChange={(e) => set("phone", e.target.value)} onBlur={blur("phone")} {...aria("phone")} />
              {err("phone")}
            </div>
            <fieldset className="field">
              <legend>Event type</legend>
              <div className="chips">
                {eventTypes.map((t, i) => (
                  <label key={t} className={cx("chip", f.type === t && "is-on")}>
                    <input type="radio" name="inq-type" value={t} checked={f.type === t} onChange={() => { set("type", t); setTouched((x) => ({ ...x, type: true })); }} {...(i === 0 ? aria("type") : {})} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
              {err("type")}
            </fieldset>
            <div className="field-row">
              <div className="field">
                <label htmlFor="inq-date">Event date</label>
                <input id="inq-date" type="date" min={today()} value={f.date} onChange={(e) => set("date", e.target.value)} onBlur={blur("date")} {...aria("date")} />
                {err("date")}
              </div>
              <div className="field">
                <label htmlFor="inq-city">City</label>
                <input id="inq-city" autoComplete="address-level2" value={f.city} onChange={(e) => set("city", e.target.value)} onBlur={blur("city")} {...aria("city")} />
                {err("city")}
              </div>
            </div>
            <div className="field">
              <label htmlFor="inq-guests">Approximate guests</label>
              <select id="inq-guests" value={f.guests} onChange={(e) => { set("guests", e.target.value); setTouched((x) => ({ ...x, guests: true })); }} onBlur={blur("guests")} {...aria("guests")}>
                <option value="">Choose a range</option>
                {guestRanges.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
              {err("guests")}
            </div>
            <fieldset className="field">
              <legend>Drinks you&apos;d like <span className="opt">(optional)</span></legend>
              <div className="chips">
                {beverageOptions.map((b) => {
                  const on = f.drinks.includes(b);
                  return (
                    <label key={b} className={cx("chip", on && "is-on")}>
                      <input type="checkbox" checked={on} onChange={() => set("drinks", on ? f.drinks.filter((x) => x !== b) : [...f.drinks, b])} />
                      <span>{on && <Check size={14} aria-hidden />}{b}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor="inq-notes">Anything else? <span className="opt">(optional)</span></label>
              <textarea id="inq-notes" rows={3} value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Venue, timings, theme, dietary needs…" />
            </div>
            <p className="form-status" role="status">{status}</p>
            <button type="submit" className="btn btn-solid inq-submit">
              <span className="btn-fill" aria-hidden />
              <span className="btn-label"><span className="btn-text">Preview inquiry</span></span>
            </button>
          </form>
        ) : (
          <div className="inq-preview">
            <h3 className="inq-preview-title" tabIndex={-1}>Your inquiry</h3>
            <pre className="inq-message">{message}</pre>
            <p className="inq-honest">
              Nothing has been sent. Copy your inquiry and send it to {brand.social.instagramHandle} on Instagram.
            </p>
            <div className="inq-actions">
              <button type="button" className="chip-btn chip-btn-solid" onClick={copy}><Copy size={16} aria-hidden /> Copy inquiry</button>
              <a className="chip-btn" href={brand.social.instagram} target="_blank" rel="noopener noreferrer">Open Instagram<span className="sr-only"> (opens in a new tab)</span></a>
              <button type="button" className="chip-btn" onClick={() => { setStep("form"); setStatus(""); }}><Pencil size={16} aria-hidden /> Edit details</button>
            </div>
            <p className="form-status" role="status">{status}</p>
          </div>
        )}
      </div>
    </div>
  );
}
