import { CONTACT } from "./data";
import { whatsappLink } from "./whatsapp";

/** What the enquiry form collects. */
export type EnquiryForm = {
  type: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  location: string;
  zip: string;
  quantity: string;
  message: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns a friendly error, or "" when the form is ready to send. */
export function checkEnquiry(form: EnquiryForm) {
  if (form.name.trim().length < 2) return "Please tell us your name.";
  if (!form.email.trim() && !form.phone.trim()) return "Please share an email or phone number so we can reach you.";
  if (form.email.trim() && !EMAIL.test(form.email.trim())) return "Please enter a valid email address.";
  if (form.message.trim().length < 5) return "Please tell us a little about what you need.";
  return "";
}

const prettyDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
};

/** The enquiry written out as a message (used for WhatsApp and email). */
export function enquiryMessage(form: EnquiryForm, referenceImage = "") {
  const lines = [
    `Enquiry: ${form.type}`,
    `Name: ${form.name.trim()}`,
    form.email.trim() && `Email: ${form.email.trim()}`,
    form.phone.trim() && `Phone: ${form.phone.trim()}`,
    form.date && `Date needed: ${prettyDate(form.date)}`,
    (form.location || form.zip.trim()) && `Location: ${[form.location, form.zip.trim()].filter(Boolean).join(" · ")}`,
    form.quantity && `Approx. quantity: ${form.quantity}`,
  ].filter(Boolean);
  return [
    "Hello Varahi Flowers!",
    "",
    ...lines,
    "",
    form.message.trim(),
    ...(referenceImage ? ["", `Reference image: ${referenceImage} (I'll attach it here)`] : []),
  ].join("\n");
}

export const enquiryWhatsApp = (form: EnquiryForm, referenceImage = "") => whatsappLink(enquiryMessage(form, referenceImage));

export const enquiryEmail = (form: EnquiryForm, referenceImage = "") =>
  `mailto:${CONTACT.ordersEmail}?subject=${encodeURIComponent(`${form.type} — ${form.name.trim()}`)}&body=${encodeURIComponent(enquiryMessage(form, referenceImage))}`;
