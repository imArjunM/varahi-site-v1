import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = { title: "Refunds & cancellations", description: "Changing or cancelling a Varahi Flowers order, and what to do if something isn’t right." };

export default function RefundsPage() {
  return (
    <InfoPage
      current="/refunds"
      kicker="Information · Refunds"
      title="If plans"
      titleEm="change."
      intro={<p>Fresh flowers are prepared especially for you, so changes and cancellations depend on how far ahead you tell us.</p>}
      sections={[
        {
          id: "cancel",
          title: "Cancelling an order",
          body: (
            <ul>
              <li><strong>Everyday orders</strong> (pooja flowers, garlands, bunches) can be cancelled free of charge up to 48 hours before delivery.</li>
              <li><strong>Wedding, event and custom orders</strong> can be cancelled up to 7 days before the event. Any deposit for flowers already sourced may not be refundable.</li>
              <li>Within these windows, flowers may already be bought and prepared, so we may not be able to refund.</li>
            </ul>
          ),
        },
        {
          id: "changes",
          title: "Changing an order",
          body: <p>We’re happy to change quantities, dates or addresses whenever we can. Message us as early as possible and we’ll confirm what’s possible on WhatsApp.</p>,
        },
        {
          id: "quality",
          title: "If something isn’t right",
          body: (
            <>
              <p>If your flowers arrive damaged or not as agreed, please send us a photo on WhatsApp within 24 hours of delivery. We will replace the item or offer a credit or refund.</p>
              <p>Because flowers are perishable, we cannot accept returns.</p>
            </>
          ),
        },
        {
          id: "how-refunds",
          title: "How refunds are paid",
          body: (
            <p>
              Approved refunds go back to the original payment method. Questions? Email <a href={`mailto:${CONTACT.ordersEmail}`}>{CONTACT.ordersEmail}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
