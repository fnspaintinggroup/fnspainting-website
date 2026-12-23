"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { contactError } from "@/lib/quote-contact";
import Image from "next/image";
import { businessDetails } from "@/lib/business";

import type { QuoteReference } from "@/lib/quote-reference";
import { prepareQuotePhoto } from "@/lib/prepare-quote-photos";
import { MAX_QUOTE_PHOTOS, MAX_QUOTE_PHOTO_BYTES, type PreparedQuotePhoto } from "@/lib/quote-uploads";

const sizes: Record<string, string[]> = {
  Interior: ["Touch-ups / few walls", "1–2 rooms", "Several rooms", "Whole home", "Not sure"],
  Exterior: ["Doors or windows", "Fence or deck", "Part of the house", "Whole exterior", "Not sure"],
  Both: ["A few small areas", "Larger areas", "Not sure"],
  "Not sure": [],
};
const small = new Set(["Touch-ups / few walls", "1–2 rooms", "Doors or windows", "Fence or deck", "A few small areas"]);
const conditions = ["High ceilings or stairs", "Damage or stains", "Apartment or strata", "Major colour change"];
const specialistServices = [
  "Strata painting", "Commercial painting", "Residential painting",
  "Timber window painting", "Ceiling repainting", "Mould-damaged ceiling restoration",
];
function referenceArea(service?: string) {
  if (service === "Exterior painting") return "Exterior";
  if (service === "Interior painting" || service === "Ceiling repainting" || service === "Mould-damaged ceiling restoration") return "Interior";
  return "";
}
const field = "mt-1 block w-full min-w-0 rounded-lg border border-ink/25 bg-white p-3 font-normal focus:border-eucalyptus";
const chip = "min-h-11 rounded-lg border border-ink/25 px-2 py-2 text-sm aria-pressed:bg-eucalyptus aria-pressed:text-white";
const link = "font-semibold text-eucalyptus underline underline-offset-4";

function trackQuoteFormSuccess(service: string, suburb: string, leadSource: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "quote_form_success", {
    form_id: "quote-form",
    form_name: "free_quote_request",
    service,
    suburb,
    lead_source: leadSource || "not_selected",
    page_path: window.location.pathname,
  });
}

function trackQuoteEmailFallback(service: string, suburb: string, leadSource: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "quote_email_fallback", {
    form_id: "quote-form",
    form_name: "free_quote_request",
    service,
    suburb,
    lead_source: leadSource || "not_selected",
    page_path: window.location.pathname,
  });
}

export function QuoteRequestForm({ initialReference = null }: { initialReference?: QuoteReference | null }) {
  const [reference, setReference] = useState(initialReference);
  const [photos, setPhotos] = useState<PreparedQuotePhoto[]>([]);
  const [preparing, setPreparing] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [suburb, setSuburb] = useState("");
  const [area, setArea] = useState(referenceArea(initialReference?.service));
  const [specialty, setSpecialty] = useState<string | null>(null);
  const inherited = reference?.service || "";
  const category = specialty ?? (specialistServices.includes(inherited) ? inherited : "");
  const service = category || (area === "Interior" || area === "Exterior" ? area + " painting" : area);
  const [scope, setScope] = useState("");
  const [flags, setFlags] = useState<string[]>([]);
  const [dimensions, setDimensions] = useState("");
  const [notes, setNotes] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [contact, setContact] = useState(false);
  const [leadSource, setLeadSource] = useState("");
  const [later, setLater] = useState(false);
  const [issue, setIssue] = useState("");
  const followUp = !scope || scope === "Not sure" || flags.length
    ? "Clarify scope or site conditions first"
    : small.has(scope) ? (photos.length ? "Review photos first" : "Ask for photos first") : "Review if a visit would help";
  const details = [
    "Painting area: " + area,
    "Scope: " + (scope || "To confirm"),
    "Conditions: " + (flags.join(", ") || "Not specified"),
    dimensions.trim() && "Approx. size: " + dimensions.trim(),
    notes.trim() && "Notes: " + notes.trim(),
    later && "Photos to follow",
    "Suggested next step: " + followUp,
  ].filter(Boolean).join("\n");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  const fallbackEmailHref = useMemo(() => {
    const body = [
      "Hi F&S Painting,",
      "",
      "I would like a free painting quote.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Suburb: ${suburb}`,
      `Service needed: ${service}`,
      `How they found us: ${leadSource}`,
      ...(reference ? [`Example viewed: ${reference.title}`, `Example link: https://www.fnspainting.com.au${reference.path}`] : []),
      "Project details:",
      details,
      "",
    ].join("\n");

    return `mailto:${businessDetails.email}?subject=${encodeURIComponent(
      "Free painting quote request",
    )}&body=${encodeURIComponent(body)}`;
  }, [details, email, leadSource, name, phone, service, suburb, reference]);

  async function handlePhotos(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files || []);
    event.target.value = "";
    if (!selected.length) return;
    setPhotoError("");
    if (photos.length + selected.length > MAX_QUOTE_PHOTOS) { setPhotoError("Please select up to 5 photos in total."); return; }
    setPreparing(true);
    try {
      const added: PreparedQuotePhoto[] = [];
      // Decode one photo at a time to avoid exhausting phone memory.
      for (const file of selected) added.push(await prepareQuotePhoto(file));
      const next = [...photos, ...added];
      if (next.reduce((sum, photo) => sum + photo.bytes, 0) > MAX_QUOTE_PHOTO_BYTES) throw new Error("These photos are too large together. Please choose fewer photos, or email the originals to us.");
      setPhotos(next);
      setLater(false);
    } catch (error) { setPhotoError(error instanceof Error ? error.message : "Unable to read the photos. Please try JPG or PNG."); }
    finally { setPreparing(false); }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (preparing || photoError || status === "sending") return;
    setIssue("");
    if (!contact) {
      event.stopPropagation();
      if (!area || !suburb.trim()) return setIssue("Choose a painting type and enter your suburb.");
      setContact(true);
      requestAnimationFrame(() => document.getElementById("contact-name")?.focus());
      return;
    }
    const problem = contactError(phone.trim(), email.trim());
    if (!name.trim() || problem) {
      event.stopPropagation();
      return setIssue(!name.trim() ? "Please enter your first name." : problem);
    }
    window.gtag?.("event", "quote_form_submit", {
      form_id: "quote-form",
      form_name: "free_quote_request",
      page_path: window.location.pathname,
    });
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          website: new FormData(event.currentTarget).get("website"),
          name,
          email,
          phone,
          suburb,
          service,
          leadSource,
          details,
          photos: photos.map(({ filename, content }) => ({ filename, content })),
          referenceKind: reference?.kind,
          referenceSlug: reference?.slug,
        }),
      });
      const data = (await response.json()) as { message?: string; setupHint?: string };

      if (!response.ok) {
        throw new Error(
          [data.message || "Unable to send the quote request.", data.setupHint]
            .filter(Boolean)
            .join(" "),
        );
      }

      trackQuoteFormSuccess(service, suburb, leadSource);
      setStatus("sent");
      setMessage(data.message || "Your quote request has been sent.");
      setName("");
      setEmail("");
      setPhone("");
      setSuburb("");
      setArea("");
      setLeadSource("");
      setNotes("");
      setPhotos([]);
      setPhotoError("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send the quote request.");
      trackQuoteEmailFallback(service, suburb, leadSource);

    }
  }

  if (status === "sent") return <section role="status" className="rounded-xl bg-gumleaf p-6">
    <h3 className="text-xl font-semibold">Thanks for your enquiry.</h3>
    <p>{message} We’ll review your project and get in touch about the next step.</p>
  </section>;

  return (
    <form
      id="quote-form" data-step={contact ? "contact" : "project"}
      className="min-w-0 scroll-mt-28 rounded-md border border-ink/10 bg-white p-6 shadow-sm sm:p-8"
      onSubmit={handleSubmit}
    >
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label>Leave this field empty<input name="website" autoComplete="off" tabIndex={-1} /></label>
      </div>
      <div id="quote-name" tabIndex={-1} className="mb-4 scroll-mt-32 text-sm">
        <a href="tel:0452209113" className={link}>Call us</a> or <a href="sms:0452209113" className={link}>text photos</a> · 0452 209 113
      </div>
      {reference && !contact ? <div className="mb-6 rounded-md bg-gumleaf p-4 text-sm">
        <p className="font-semibold">Example you viewed</p>
        <a className="underline" href={reference.path}>{reference.title}</a>
        <p>{reference.location} — reference only. Enter your own property suburb below.</p>
        <button type="button" className="mt-2 underline" onClick={() => {
          if (!scope && area === referenceArea(reference.service)) setArea("");
          setReference(null);
        }}>Remove example</button>
      </div> : null}
      <fieldset disabled={status === "sending"} className="min-w-0">
        <div className="flex items-center justify-between text-sm">
          <span>{contact ? "2 of 2 · Contact" : "1 of 2 · Your project"}</span>
          {contact && <button type="button" className={link} onClick={() => {
            setContact(false); setIssue(""); setStatus("idle"); setMessage("");
            requestAnimationFrame(() => document.getElementById("quote-name")?.focus());
          }}>Go back</button>}
        </div>
        <div className="my-3 h-1 rounded-full bg-gumleaf"><div className={contact ? "h-full rounded-full bg-eucalyptus" : "h-full w-1/2 rounded-full bg-eucalyptus"} /></div>
        <div hidden={contact}>
          <h3 className="mb-2 text-xl font-semibold">What would you like painted?</h3>
          <div className="grid grid-cols-2 gap-2">
            {Object.keys(sizes).map(item => <button type="button" key={item} className={chip} aria-pressed={area === item}
              onClick={() => { if (area !== item) {
                if (item === "Exterior" && referenceArea(category) === "Interior") setSpecialty("");
                setArea(item); setScope(""); setIssue(""); setExpanded(!!flags.length || !!notes);
              } }}>{item}</button>)}
          </div>
          {!!sizes[area]?.length && <>
            <p className="mb-2 mt-4 font-semibold">How much painting? <span className="text-sm font-normal">(optional)</span></p>
            <div className="grid grid-cols-2 gap-2">
              {sizes[area].map(item => <button type="button" key={item} className={chip} aria-pressed={scope === item}
                onClick={() => { setScope(item); setExpanded(small.has(item) || !!flags.length || !!notes); }}>{item}</button>)}
            </div>
          </>}
          <label className="mt-3 block text-sm">Strata, commercial or specialist work (optional)
            <select className={field} value={category} onChange={e => setSpecialty(e.target.value)}>
              <option value="">No specific service</option>
              {specialistServices.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <details className="mt-3 rounded-lg bg-gumleaf/40 p-3">
            <summary className="cursor-pointer font-semibold">Photos &amp; sizes (optional) {photos.length ? "· " + photos.length : ""}</summary>
            <p className="mt-2 text-sm">A wide shot and a close-up of any damage may help us quote without a visit. Only take photos from safe ground.</p>
      <fieldset className="min-w-0 mt-5 rounded-md border border-ink/15 p-4" disabled={preparing}>
        <legend className="px-1 text-sm font-semibold">Up to 5 photos</legend>
        <p id="photo-help" className="mb-3 text-sm text-ink/65">Choose up to 5 photos, up to 20 MB each (100 MB total). JPG, PNG, WebP or HEIC. We automatically resize copies for email. Your original photos stay unchanged.</p>
        <input className="w-full min-w-0 max-w-full text-sm" aria-describedby="photo-help photo-error" aria-label="Add project photos" type="file" multiple accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" onChange={handlePhotos} />
        {preparing ? <p role="status">Preparing photos…</p> : null}
        <p role="status" className="mt-3 text-sm font-semibold">{photos.length} of 5 photos ready to send</p>
        <ul className="mt-3 space-y-2">{photos.map((photo) => <li key={photo.id} className="flex flex-wrap items-center gap-3 text-sm">
          {photo.preview ? <Image unoptimized width={56} height={56} src={photo.preview} alt="Selected project photo" className="h-14 w-14 rounded object-cover" /> : null}
          <span className="break-all">{photo.filename}</span>
          <button type="button" className="underline" aria-label={`Remove ${photo.filename}`} onClick={() => setPhotos(photos.filter((item) => item.id !== photo.id))}>Remove</button>
        </li>)}</ul>
        <p id="photo-error" role="alert" className="mt-2 text-sm text-clay">{photoError ? `Photos were not added. ${photoError}` : ""}</p>
        {photoError ? <button type="button" className="mt-2 text-sm underline" onClick={() => setPhotoError("")}>{photos.length ? "Continue with ready photos only" : "Continue without photos"}</button> : null}
        <p className="mt-3 text-sm text-ink/65">Photos are emailed with your enquiry for quoting and are not automatically published. Please avoid including people or sensitive documents.</p>
      </fieldset>
            <label className="mt-2 block">Approximate size<input className={field} maxLength={160} placeholder="e.g. 2 walls, 4 m wide" value={dimensions} onChange={e => setDimensions(e.target.value)} /></label>
            {!photos.length && <button type="button" disabled={preparing} className={link} onClick={() => {setLater(true); setPhotoError("");}}>{later ? "Send photos later ✓" : "I’ll send photos later"}</button>}
          </details>
          <details className="mt-3 rounded-lg border border-ink/15 p-3" open={expanded} onToggle={e => setExpanded(e.currentTarget.open)}>
            <summary className="cursor-pointer font-semibold">Site conditions &amp; notes (optional)</summary>
            <div className="mt-3 grid grid-cols-2 gap-2">{conditions.map(item => <button key={item} type="button" className={chip} aria-pressed={flags.includes(item)}
              onClick={() => setFlags(flags.includes(item) ? flags.filter(f => f !== item) : [...flags, item])}>{item}</button>)}</div>
            <label className="mt-2 block">Anything else?<textarea rows={2} maxLength={2000} className={field} value={notes} onChange={e => setNotes(e.target.value)} /></label>
            <label className="mt-2 block">How did you find us? (optional)
              <select className={field} value={leadSource} onChange={e => setLeadSource(e.target.value)}>
                <option value="">Select an option</option>
                <option>Google Search</option>
                <option>Google Maps</option>
                <option>ChatGPT Search</option>
                <option>Recommendation or referral</option>
                <option>Other</option>
              </select>
            </label>
          </details>
          <label className="mt-3 block font-semibold">Suburb<input autoComplete="address-level2" placeholder="e.g. Chatswood" maxLength={120} className={field} required={!contact} value={suburb} onChange={e => setSuburb(e.target.value)} /></label>
        </div>
        {contact && <div className="grid gap-4">
          <label>First name<input id="contact-name" className={field + " scroll-mt-40"} autoComplete="given-name" required maxLength={120} value={name} onChange={e => setName(e.target.value)} /></label>
          <p>Enter a phone number, an email or both.</p>
          <label>Phone number<input type="tel" autoComplete="tel" className={field} maxLength={50} value={phone} onChange={e => setPhone(e.target.value)} /></label>
          <label>Email address<input type="email" autoComplete="email" className={field} maxLength={254} value={email} onChange={e => setEmail(e.target.value)} /></label>
          <p className="text-sm">{photos.length ? photos.length + " photo(s) ready to send." : "You can send photos later."}</p>
        </div>}
        {(issue || photoError) && <p role="alert" className="mt-2 text-clay">{issue || "Please review the photo section before continuing."}</p>}

      <button
        className="mt-6 inline-flex rounded-md bg-clay px-6 py-3 font-semibold text-white transition hover:bg-clay/90 disabled:cursor-not-allowed disabled:bg-ink/25"
        disabled={status === "sending" || preparing || Boolean(photoError)}
        type="submit"
      >
        {status === "sending" ? "Sending..." : contact ? "Request my quote" : "Next →"}
      </button>
      </fieldset>
      <p
        role="status"
        className={`mt-4 text-sm ${
          status === "error" ? "text-clay" : "text-ink/55"
        }`}
      >
        {message || `Your quote request will be sent to ${businessDetails.email}.`}
      </p>
      {status === "error" ? (
        <div className="mt-3 rounded-lg bg-gumleaf/40 p-4">
        <p>Your enquiry hasn’t been confirmed. You can also reach us directly.</p>
        <p className="mt-2"><a className={link} href="tel:0452209113">Call</a> or <a className={link} href="sms:0452209113">text photos</a> to 0452 209 113.</p>
        <a
          className="mt-3 inline-flex rounded-md border border-eucalyptus px-4 py-2 text-sm font-semibold text-eucalyptus transition hover:bg-gumleaf"
          href={fallbackEmailHref}
        >
          Email {businessDetails.email} — attach photos manually
        </a>
        </div>
      ) : null}
    </form>
  );
}
