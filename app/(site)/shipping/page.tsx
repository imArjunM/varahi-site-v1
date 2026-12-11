import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { CONTACT, LOCATIONS } from "@/lib/data";

export const metadata: Metadata = { title: "Shipping & delivery", description: "Where Varahi Flowers delivers, how far ahead to order, and how delivery works." };

export default function ShippingPage() {
  return (
    <InfoPage
      current="/shipping"
      kicker="Information · Delivery"
      title="Fresh, and"
      titleEm="right on time."
      intro={<p>Fresh flowers don’t wait, so we plan every delivery around the day you need them. Here is how delivery works.</p>}
      sections={[
        {
          id: "areas",
          title: "Where we deliver",
          body: (
            <>
              <ul>
                {LOCATIONS.map((location) => (
                  <li key={location.place}>
                    <strong>{location.place}</strong> — {location.label.toLowerCase()}
                  </li>
                ))}
              </ul>
              <p>Wholesale and bulk orders are available across the USA. Outside these areas? <Link href="/enquiry?type=Wholesale%20%2F%20bulk%20order">Send us an enquiry</Link> and we’ll find a way.</p>
            </>
          ),
        },
        {
          id: "lead-times",
          title: "How far ahead to order",
          body: (
            <ul>
              <li><strong>Daily pooja flowers and loose flowers</strong> — at least 1–2 days ahead.</li>
              <li><strong>Garlands</strong> — at least 2–3 days ahead.</li>
              <li><strong>Wedding and event flowers</strong> — 2 weeks or more, so we can plan with you.</li>
              <li><strong>Festival weeks</strong> — book early; see the <Link href="/festivals">festival calendar</Link>.</li>
            </ul>
          ),
        },
        {
          id: "how",
          title: "Delivery and pickup",
          body: (
            <>
              <p>When we confirm your order on WhatsApp we agree the delivery address, time window and any delivery fee. Pickup can also be arranged.</p>
              <p>Please make sure someone is available to receive the flowers and keep them cool and out of direct sunlight.</p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changing a delivery",
          body: (
            <p>
              Need a different date or address? Message us on WhatsApp or call <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a> as early as you can. See <Link href="/refunds">refunds &amp; cancellations</Link> for timings.
            </p>
          ),
        },
      ]}
    />
  );
}
