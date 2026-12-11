import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/InfoPage";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = { title: "FAQs", description: "Answers to common questions about ordering flowers and garlands from Varahi Flowers." };

const groups: Array<{ id: string; title: string; items: Array<[string, React.ReactNode]> }> = [
  {
    id: "ordering",
    title: "Ordering",
    items: [
      ["How do I place an order?", <>Add flowers to your <Link href="/cart">cart</Link>, then choose <em>Checkout on WhatsApp</em>. Your list, quantities and total open in a WhatsApp message to our team — press send and we’ll confirm the rest.</>],
      ["Do I pay on the website?", "No. We confirm availability, delivery and the final amount on WhatsApp first, then agree payment with you."],
      ["Can I order something that isn’t in the shop?", <>Yes — custom garlands, temple decorations and large orders are our favourite kind. <Link href="/enquiry?type=Custom%20order">Send a custom enquiry</Link>.</>],
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    items: [
      ["Where do you deliver?", <>Farmington Hills, Michigan and nearby; Prosper, Dallas, Texas; and Columbus, Ohio is opening soon. Wholesale is available across the USA. See <Link href="/shipping">shipping &amp; delivery</Link>.</>],
      ["How far in advance should I order?", "1–2 days for daily flowers, 2–3 days for garlands, and 2 weeks or more for weddings and events. Festival weeks fill up quickly."],
    ],
  },
  {
    id: "flowers",
    title: "Flowers & festivals",
    items: [
      ["How fresh are the flowers?", "Flowers are selected close to your delivery date and prepared to order, so they arrive at their best."],
      ["Do you prepare flowers for festivals?", <>Yes. The <Link href="/festivals">festival calendar</Link> shows upcoming festivals with suggested flowers you can add to your cart.</>],
      ["Can I change or cancel an order?", <>Usually, yes — see <Link href="/refunds">refunds &amp; cancellations</Link> for the timings.</>],
    ],
  },
];

export default function FaqPage() {
  return (
    <InfoPage
      current="/faq"
      kicker="Information · FAQs"
      title="Questions,"
      titleEm="gently answered."
      showUpdated={false}
      intro={
        <p>
          Everything you need to know about ordering from Varahi Flowers. Can’t find your answer? Call <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
        </p>
      }
      sections={groups.map((group) => ({
        id: group.id,
        title: group.title,
        body: (
          <div className="faq-list">
            {group.items.map(([question, answer], index) => (
              <details key={question} className="faq-item" open={group.id === "ordering" && index === 0}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        ),
      }))}
    />
  );
}
