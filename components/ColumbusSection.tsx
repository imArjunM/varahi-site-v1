import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CONTACT } from "@/lib/data";
import { WhatsAppIcon } from "./icons";
import { DiyaRow } from "./temple";

/** Where Varahi Flowers is, with Columbus highlighted as the next opening. */
const STOPS = [
  { place: "Farmington Hills", state: "Michigan", status: "Now serving", note: "Our home & primary studio" },
  { place: "Columbus", state: "Ohio", status: "Opening soon", note: "Pre-orders open now", highlight: true },
  { place: "Prosper, Dallas", state: "Texas", status: "Now serving", note: "Weddings, pooja & festivals" },
] as const;

const notifyMessage = "Hello Varahi Flowers! Please let me know when your Columbus, Ohio location opens.";

/**
 * Homepage section: "Visit us soon in Columbus". The announcement bar's
 * "Visit us soon in Columbus" link scrolls here (#columbus).
 */
export function ColumbusSection() {
  return (
    <section className="columbus-section" id="columbus" aria-labelledby="columbus-title">
      <div className="container-wide">
        <div className="columbus-card">
          <span className="columbus-corner tl" aria-hidden="true" />
          <span className="columbus-corner tr" aria-hidden="true" />
          <span className="columbus-corner bl" aria-hidden="true" />
          <span className="columbus-corner br" aria-hidden="true" />

          <div className="columbus-copy">
            <p className="columbus-badge">
              <i aria-hidden="true" /> Opening soon · Columbus, Ohio
            </p>
            <h2 id="columbus-title">
              Visit us soon
              <br />
              in <em>Columbus.</em>
            </h2>
            <p>
              Our second home is on its way. Fresh garlands, pooja flowers and festival florals, made the traditional way, now
              closer to Ohio’s families and temples. Pre-order for pickup or delivery, and be the first to know when the doors
              open.
            </p>
            <div className="columbus-actions">
              <Link className="button button-burgundy" href="/enquiry?location=columbus">
                Pre-order for Columbus <ArrowRight size={16} />
              </Link>
              <a className="text-link" href={`${CONTACT.whatsapp}?text=${encodeURIComponent(notifyMessage)}`} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={15} /> Notify me when it opens
              </a>
            </div>
          </div>

          <div className="columbus-map">
            <DiyaRow count={3} size={30} className="columbus-diyas" />
            <ol className="columbus-stops">
              {STOPS.map((stop) => (
                <li key={stop.place} className={"highlight" in stop ? "is-next" : undefined}>
                  <span className="columbus-pin" aria-hidden="true">
                    <MapPin size={16} />
                  </span>
                  <div>
                    <strong>
                      {stop.place}, <span>{stop.state}</span>
                    </strong>
                    <small>{stop.note}</small>
                  </div>
                  <em>{stop.status}</em>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
