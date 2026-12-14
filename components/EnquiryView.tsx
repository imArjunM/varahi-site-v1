"use client";

import { DiyaRow } from "./temple";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, Upload } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { CONTACT, LOCATIONS, enquiryTypes, serviceLocations } from "@/lib/data";
import { checkEnquiry, enquiryEmail, enquiryWhatsApp, type EnquiryForm } from "@/lib/enquiry";
import { useSound } from "@/lib/sound";

type Props = { initialType: string; festival: string; initialDate: string; initialLocation?: string };

export function EnquiryView({ initialType, festival, initialDate, initialLocation = "" }: Props) {
  const [form, setForm] = useState<EnquiryForm>({
    type: initialType,
    name: "",
    email: "",
    phone: "",
    date: initialDate,
    location: initialLocation,
    zip: "",
    quantity: "",
    message: festival ? `Flowers for ${festival}. ` : "",
  });
  const { ring } = useSound();
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [sentVia, setSentVia] = useState<"whatsapp" | "email" | null>(null);
  const set = (key: keyof EnquiryForm, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const whatsappHref = enquiryWhatsApp(form, fileName);
  const emailHref = enquiryEmail(form, fileName);

  /** Opens WhatsApp (or the email app) with the enquiry written out — no server needed. */
  const send = (via: "whatsapp" | "email") => {
    setError("");
    const problem = checkEnquiry(form);
    if (problem) {
      setError(problem);
      return;
    }
    if (via === "whatsapp") window.open(whatsappHref, "_blank", "noopener");
    else window.location.href = emailHref;
    setSentVia(via);
    ring("blessing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    send("whatsapp");
  };

  return (
    <div className="enquiry-page">
      <div className="enquiry-main container-wide">
        {sentVia ? (
          <section className="enquiry-success-page">
            <DiyaRow count={3} size={44} className="success-diyas" />
            <p className="kicker">{sentVia === "whatsapp" ? "Enquiry ready in WhatsApp" : "Enquiry ready in your email"}</p>
            <h1>
              Just press send,
              <br />
              <em>we’ll take it from there.</em>
            </h1>
            <p>
              {sentVia === "whatsapp"
                ? "We’ve opened WhatsApp with your enquiry written out. Press send and our flower team will reply there. If it didn’t open, use the button below."
                : `We’ve opened your email app with your enquiry to ${CONTACT.ordersEmail}. Press send and we’ll reply within one business day.`}
              {fileName && " Remember to attach your reference image."}
            </p>
            <div className="enquiry-success-actions">
              <a className="button button-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={17} /> {sentVia === "whatsapp" ? "Open WhatsApp again" : "Send on WhatsApp instead"}
              </a>
              <a className="text-link" href={emailHref}>
                {sentVia === "email" ? "Open email again" : "Send by email instead"} <Mail size={15} />
              </a>
              <button type="button" className="text-link" onClick={() => setSentVia(null)}>
                Edit my enquiry <ArrowRight size={15} />
              </button>
              <Link className="text-link" href="/shop">
                Browse the shop <ArrowRight size={15} />
              </Link>
            </div>
          </section>
        ) : (
          <>
            <section className="enquiry-heading">
              <div>
                <p className="kicker ornate">{festival ? `Festival flowers · ${festival}` : "A little more conversation"}</p>
                <h1>
                  Let’s make something
                  <br />
                  <em>meaningful.</em>
                </h1>
              </div>
              <p>A question, a custom garland, a wedding, a festival or a wholesale order — tell us what you need and our team will take it from there.</p>
            </section>

            <div className="enquiry-layout">
              <aside className="enquiry-aside">
                <div className="enquiry-aside-card">
                  <p className="kicker">Prefer to chat?</p>
                  <p>Message our flower team directly — we usually reply within a few hours.</p>
                  <a className="button button-whatsapp button-full" href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
                    <WhatsAppIcon size={17} /> Chat on WhatsApp
                  </a>
                </div>
                <dl className="enquiry-contact">
                  <div>
                    <dt>General enquiries</dt>
                    <dd>
                      <a href={`mailto:${CONTACT.generalEmail}`}>{CONTACT.generalEmail}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Order enquiries</dt>
                    <dd>
                      <a href={`mailto:${CONTACT.ordersEmail}`}>{CONTACT.ordersEmail}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd>
                      <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
                    </dd>
                  </div>
                  {LOCATIONS.map((location) => (
                    <div key={location.place}>
                      <dt>{location.label}</dt>
                      <dd>{location.place}</dd>
                    </div>
                  ))}
                </dl>
              </aside>

              <form className="enquiry-form-card" onSubmit={onSubmit} noValidate>
                <div className="form-section">
                  <span className="field-label" id="e-type-label">What is your enquiry about?</span>
                  <div className="type-chips" role="radiogroup" aria-labelledby="e-type-label">
                    {enquiryTypes.map((type) => (
                      <button type="button" key={type} role="radio" aria-checked={form.type === type} className={form.type === type ? "active" : ""} onClick={() => set("type", type)}>
                        {type}
                      </button>
                    ))}
                  </div>

                  <label htmlFor="e-name">
                    Your name <span className="req">*</span>
                  </label>
                  <input id="e-name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="First and last name" autoComplete="name" required />

                  <div className="form-two-col">
                    <div>
                      <label htmlFor="e-email">Email</label>
                      <input id="e-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" autoComplete="email" />
                    </div>
                    <div>
                      <label htmlFor="e-phone">Phone / WhatsApp</label>
                      <input id="e-phone" type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="(555) 000-0000" autoComplete="tel" />
                    </div>
                  </div>
                  <p className="field-hint">Share an email or phone number — whichever you prefer.</p>

                  <div className="form-two-col">
                    <div>
                      <label htmlFor="e-date">Date needed</label>
                      <input id="e-date" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
                    </div>
                    <div>
                      <label htmlFor="e-location">Location</label>
                      <select id="e-location" value={form.location} onChange={(e) => set("location", e.target.value)}>
                        <option value="">Select a service location</option>
                        {serviceLocations.map((location) => (
                          <option key={location}>{location}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-two-col">
                    <div>
                      <label htmlFor="e-zip">ZIP code</label>
                      <input id="e-zip" value={form.zip} onChange={(e) => set("zip", e.target.value)} placeholder="e.g. 48335" inputMode="numeric" />
                    </div>
                    <div>
                      <label htmlFor="e-qty">Approx. quantity</label>
                      <input id="e-qty" type="number" min={1} value={form.quantity} onChange={(e) => set("quantity", e.target.value)} placeholder="e.g. 10 garlands" inputMode="numeric" />
                    </div>
                  </div>

                  <label htmlFor="e-message">
                    Your message <span className="req">*</span>
                  </label>
                  <textarea id="e-message" value={form.message} onChange={(e) => set("message", e.target.value)} rows={6} placeholder="Tell us about the occasion, the flowers you have in mind, colours, garland lengths…" required />

                  <span className="field-label">
                    Reference image <span className="muted">(optional)</span>
                  </span>
                  <label className="upload-box">
                    <input type="file" accept="image/png,image/jpeg" className="sr-only" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
                    <Upload size={18} />
                    <span>{fileName ? fileName : <>Choose an image, or <u>browse</u></>}</span>
                    <small>JPG or PNG · you can share it with us on WhatsApp</small>
                  </label>

                  {error && (
                    <p className="form-error" role="alert">
                      {error}
                    </p>
                  )}
                  <div className="form-actions">
                    <p className="field-hint">Your enquiry opens in WhatsApp or email, ready to send. We reply within one business day.</p>
                    <div className="form-action-buttons">
                      <button type="button" className="text-link" onClick={() => send("email")}>
                        Send by email <Mail size={15} />
                      </button>
                      <button className="button button-whatsapp">
                        <WhatsAppIcon size={17} /> Send on WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
