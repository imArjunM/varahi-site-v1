import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = { title: "Terms & conditions", description: "The terms that apply when you browse and order from Varahi Flowers." };

export default function TermsPage() {
  return (
    <InfoPage
      current="/terms"
      kicker="Information · Terms"
      title="Terms &"
      titleEm="conditions."
      intro={<p>These terms apply when you use this website and order from Varahi Flowers. By placing an order or sending an enquiry, you agree to them.</p>}
      sections={[
        {
          id: "orders",
          title: "Orders and confirmation",
          body: (
            <>
              <p>Adding items to your cart and checking out on WhatsApp sends us an order request. Your order is confirmed only once our team replies to confirm availability, delivery and payment.</p>
              <p>We may decline or adjust an order — for example when a flower is out of season — and will always tell you before going ahead.</p>
            </>
          ),
        },
        {
          id: "pricing",
          title: "Prices and payment",
          body: (
            <ul>
              <li>Prices are shown in US dollars and are the starting price for each item.</li>
              <li>Custom lengths, special flowers, delivery and large orders may change the final price. We confirm the final amount on WhatsApp before you pay.</li>
              <li>Payment methods and timing are agreed when we confirm your order.</li>
            </ul>
          ),
        },
        {
          id: "flowers",
          title: "Natural flowers",
          body: (
            <p>Every flower is a natural product. Colour, size and bloom can vary from photographs and between seasons. When a flower is unavailable we may substitute one of similar style and value, and we will let you know first for wedding and custom orders.</p>
          ),
        },
        {
          id: "delivery",
          title: "Delivery and cancellations",
          body: (
            <p>
              Delivery areas, lead times and fees are explained in <Link href="/shipping">shipping &amp; delivery</Link>. Changes, cancellations and quality concerns are covered in <Link href="/refunds">refunds &amp; cancellations</Link>.
            </p>
          ),
        },
        {
          id: "content",
          title: "Website content",
          body: <p>All photographs, text and designs on this website belong to Varahi Flowers and may not be copied or reused without our permission.</p>,
        },
        {
          id: "liability",
          title: "Liability",
          body: <p>We take great care with every order. To the extent the law allows, our responsibility for any order is limited to the amount you paid for it.</p>,
        },
        {
          id: "law",
          title: "Governing law and contact",
          body: (
            <p>
              These terms are governed by the laws of the State of Michigan, USA. For any question, email <a href={`mailto:${CONTACT.ordersEmail}`}>{CONTACT.ordersEmail}</a> or call <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
