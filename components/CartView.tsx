"use client";

import { DiyaRow } from "./temple";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Minus, Plus, Trash2 } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { formatMoney, formatPrice, pad2, serviceLocations } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { useSound } from "@/lib/sound";
import { orderMessage, whatsappLink } from "@/lib/whatsapp";

export function CartView() {
  const { lines, itemCount, subtotal, ready, updateQuantity, removeItem, clearCart } = useCart();
  const { ring } = useSound();
  const [details, setDetails] = useState({ name: "", date: "", location: "", zip: "", note: "" });
  const [sent, setSent] = useState(false);
  const set = (key: keyof typeof details, value: string) => setDetails((current) => ({ ...current, [key]: value }));

  const checkout = () => {
    const url = whatsappLink(orderMessage(lines, subtotal, details));
    ring("blessing");
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <div className="cart-page">
      <div className="cart-main container-wide">
        <div className="cart-heading">
          <div>
            <p className="kicker ornate">Your temple basket</p>
            <h1>
              Ready when
              <br />
              <em>you are.</em>
            </h1>
          </div>
          <p>Review your flowers and quantities below. Checkout sends your order straight to our team on WhatsApp, where we confirm availability and delivery.</p>
        </div>

        {!ready ? (
          <div className="cart-loading" aria-hidden="true" />
        ) : lines.length === 0 ? (
          <section className="cart-empty">
            <DiyaRow count={3} size={44} className="cart-empty-diyas" />
            <p className="kicker">Your cart is quiet</p>
            <h2>Begin with a flower.</h2>
            <p>Browse the collection and add anything that feels right. When you’re ready, checkout sends your order to us on WhatsApp.</p>
            <Link className="button button-burgundy" href="/shop">
              Explore the shop <ArrowRight size={15} />
            </Link>
          </section>
        ) : (
          <section className="cart-layout">
            <div className="cart-items">
              <div className="cart-items-head">
                <span>
                  {pad2(itemCount)} {itemCount === 1 ? "item" : "items"} in your cart
                </span>
                <Link href="/shop">
                  Continue shopping <ArrowRight size={14} />
                </Link>
              </div>
              {lines.map((line) => (
                <article className="cart-item" key={line.id}>
                  <Image src={line.image} alt={line.name} width={200} height={235} sizes="92px" />
                  <div className="cart-item-info">
                    <p className="product-type">{line.type}</p>
                    <h2>{line.name}</h2>
                    <span>
                      {formatPrice(line.price)} each · {line.size}
                    </span>
                  </div>
                  <div className="cart-item-controls">
                    <div className="cart-quantity">
                      <button onClick={() => updateQuantity(line.id, line.quantity - 1)} aria-label={`Decrease ${line.name}`}>
                        <Minus size={14} />
                      </button>
                      <span aria-live="polite">{pad2(line.quantity)}</span>
                      <button onClick={() => updateQuantity(line.id, line.quantity + 1)} aria-label={`Increase ${line.name}`}>
                        <Plus size={14} />
                      </button>
                    </div>
                    <strong className="cart-line-total">{formatMoney(line.lineTotal)}</strong>
                    <button className="cart-remove" onClick={() => removeItem(line.id)} aria-label={`Remove ${line.name}`}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </article>
              ))}
              <div className="cart-items-foot">
                <button className="text-button" onClick={clearCart}>
                  Clear cart
                </button>
              </div>
            </div>

            <aside className="cart-summary" aria-label="Order summary">
              <p className="kicker">Order summary</p>
              <h2>
                Your
                <br />
                <em>selection.</em>
              </h2>
              <ul className="summary-lines">
                {lines.map((line) => (
                  <li key={line.id}>
                    <span>
                      {line.name} <i>× {line.quantity}</i>
                    </span>
                    <span>{formatMoney(line.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <dl className="summary-totals">
                <div>
                  <dt>Subtotal · {itemCount} {itemCount === 1 ? "item" : "items"}</dt>
                  <dd>{formatMoney(subtotal)}</dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>Confirmed on WhatsApp</dd>
                </div>
                <div className="summary-total">
                  <dt>Total</dt>
                  <dd>{formatMoney(subtotal)}</dd>
                </div>
              </dl>

              <details className="summary-details">
                <summary>Add delivery details (optional)</summary>
                <div className="form-section">
                  <label htmlFor="c-name">Your name</label>
                  <input id="c-name" value={details.name} onChange={(e) => set("name", e.target.value)} placeholder="First and last name" autoComplete="name" />
                  <label htmlFor="c-date">Needed by</label>
                  <input id="c-date" type="date" value={details.date} onChange={(e) => set("date", e.target.value)} />
                  <label htmlFor="c-location">Delivery location</label>
                  <select id="c-location" value={details.location} onChange={(e) => set("location", e.target.value)}>
                    <option value="">Select a service location</option>
                    {serviceLocations.map((location) => (
                      <option key={location}>{location}</option>
                    ))}
                  </select>
                  <label htmlFor="c-zip">ZIP code</label>
                  <input id="c-zip" value={details.zip} onChange={(e) => set("zip", e.target.value)} placeholder="e.g. 48335" inputMode="numeric" />
                  <label htmlFor="c-note">Note</label>
                  <textarea id="c-note" value={details.note} onChange={(e) => set("note", e.target.value)} rows={3} placeholder="Garland length, colours, delivery time…" />
                </div>
              </details>

              <button className="button button-whatsapp button-full" onClick={checkout}>
                <WhatsAppIcon size={18} /> Checkout on WhatsApp
              </button>
              {sent ? (
                <div className="summary-sent" role="status">
                  <Check size={14} /> Your order message is ready in WhatsApp — just press send.{" "}
                  <button className="text-button" onClick={clearCart}>
                    Clear cart
                  </button>
                </div>
              ) : (
                <p className="cart-summary-note">We’ll reply on WhatsApp to confirm availability, delivery and payment.</p>
              )}
            </aside>
          </section>
        )}
      </div>
    </div>
  );
}
