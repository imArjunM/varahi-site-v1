import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = { title: "Privacy policy", description: "How Varahi Flowers collects, uses and protects your information." };

export default function PrivacyPage() {
  return (
    <InfoPage
      current="/privacy"
      kicker="Information · Privacy"
      title="Your trust,"
      titleEm="carefully kept."
      intro={<p>This policy explains what information Varahi Flowers collects when you use this website, why we collect it, and the choices you have.</p>}
      sections={[
        {
          id: "what-we-collect",
          title: "What we collect",
          body: (
            <>
              <p>We only collect what we need to answer your enquiries and prepare your flowers:</p>
              <ul>
                <li><strong>Enquiry form.</strong> Your name, email address and/or phone number, the date you need flowers, your service location and ZIP code, quantity, and the message you write.</li>
                <li><strong>WhatsApp orders.</strong> When you check out, your cart and any delivery details you add are placed in a WhatsApp message. Nothing is sent until you press send in WhatsApp.</li>
                <li><strong>Preferences in your browser.</strong> Your cart, language and sound settings are stored on your own device (local storage) so they are still there when you come back. They are not sent to us.</li>
              </ul>
              <p>We do not collect payment card details on this website.</p>
            </>
          ),
        },
        {
          id: "how-we-use",
          title: "How we use it",
          body: (
            <ul>
              <li>To reply to your enquiry, confirm orders, availability, delivery and payment.</li>
              <li>To prepare and deliver your flowers on the date you need them.</li>
              <li>To keep simple records of enquiries and orders for our business.</li>
            </ul>
          ),
        },
        {
          id: "sharing",
          title: "Sharing your information",
          body: (
            <>
              <p>We never sell your personal information. We share it only when needed to serve you — for example with a delivery partner who needs your address — or when the law requires it.</p>
              <p>Conversations on WhatsApp are also covered by WhatsApp’s own privacy policy.</p>
            </>
          ),
        },
        {
          id: "retention",
          title: "How long we keep it",
          body: <p>We keep enquiry and order details for as long as we need them to serve you and to meet our record-keeping obligations, and then delete them.</p>,
        },
        {
          id: "your-choices",
          title: "Your choices",
          body: (
            <>
              <p>
                You can ask us to see, correct or delete the information we hold about you by writing to <a href={`mailto:${CONTACT.generalEmail}`}>{CONTACT.generalEmail}</a>.
              </p>
              <p>You can clear your cart and preferences at any time by clearing this site’s data in your browser.</p>
            </>
          ),
        },
        {
          id: "children",
          title: "Children",
          body: <p>This website is intended for adults placing orders. We do not knowingly collect information from children under 13.</p>,
        },
        {
          id: "changes",
          title: "Changes and contact",
          body: (
            <p>
              We may update this policy from time to time; the date at the top shows the latest version. Questions? Email <a href={`mailto:${CONTACT.generalEmail}`}>{CONTACT.generalEmail}</a>, call <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>, or read our <Link href="/terms">terms &amp; conditions</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
