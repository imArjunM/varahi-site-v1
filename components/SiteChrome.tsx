import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONTACT } from "@/lib/data";
import { WhatsAppIcon } from "./icons";

export function Announcement() {
  return (
    <div className="announcement">
      <span>Fresh flowers, sacred traditions, timeless moments.</span>
      <span className="announcement-center">
        Serving customers across the USA <i>·</i> Wholesale available
      </span>
      <Link href="/#columbus">
        Visit us soon in Columbus <ArrowRight size={13} />
      </Link>
    </div>
  );
}

export function FloatingWhatsApp() {
  return (
    <a className="floating-enquire" href={`${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Varahi Flowers! I have a question.")}`} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
      <WhatsAppIcon size={18} /> <span>Chat on WhatsApp</span>
    </a>
  );
}
