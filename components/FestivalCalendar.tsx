"use client";

import { DiyaRow } from "./temple";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { FESTIVAL_YEAR, IMAGES, festivalDate, festivals, formatPrice, monthName, pad2 } from "@/lib/data";
import { useCatalog } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { useSound } from "@/lib/sound";
import { daysUntil, festivalEnquiryHref } from "@/lib/festivals";

const months = Array.from(new Set(festivals.map((festival) => festivalDate(festival.date).month))).sort((a, b) => a - b);

const countdown = (days: number) => (days === 0 ? "Today" : days === 1 ? "Tomorrow" : days > 0 ? `In ${days} days` : "Celebrated");

export function FestivalCalendar() {
  const [month, setMonth] = useState<number | "all">("all");
  const [today, setToday] = useState<Record<string, number> | null>(null);
  const { addItem, quantityOf } = useCart();
  const { bySlug } = useCatalog();
  const { ring } = useSound();

  // Countdown depends on the visitor's date, so compute it after mount.
  useEffect(() => setToday(Object.fromEntries(festivals.map((festival) => [festival.name, daysUntil(festival)]))), []);

  const next = useMemo(() => (today ? festivals.find((festival) => today[festival.name] >= 0) : undefined), [today]);
  const visibleMonths = month === "all" ? months : [month];

  return (
    <div className="festival-page">
      <section className="festival-hero container-wide">
        <div>
          <p className="kicker ornate">A living calendar · {FESTIVAL_YEAR}</p>
          <h1>
            Mark the
            <br />
            <em>moment.</em>
          </h1>
        </div>
        <div className="festival-hero-aside">
          <DiyaRow count={5} size={36} />
          <p>From harvest festivals to the quiet rhythm of a daily puja, flowers help us keep time in the most beautiful way. Plan ahead — festival weeks book early.</p>
          {next && (
            <a className="festival-next" href={`#${next.date}`}>
              <span>Next up · {countdown(today![next.name])}</span>
              <strong>{next.name}</strong>
              <small>
                {festivalDate(next.date).date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} <ArrowRight size={13} />
              </small>
            </a>
          )}
        </div>
      </section>

      <nav className="festival-tabs" aria-label="Filter by month">
        <div className="container-wide">
          <button className={month === "all" ? "active" : ""} onClick={() => setMonth("all")}>
            All year
          </button>
          {months.map((index) => (
            <button key={index} className={month === index ? "active" : ""} onClick={() => setMonth(index)}>
              {monthName(index).slice(0, 3)}
            </button>
          ))}
        </div>
      </nav>

      <section className="festival-months container-wide">
        {visibleMonths.map((index) => (
          <div className="festival-month" key={index}>
            <div className="festival-month-label">
              <span>{pad2(index + 1)}</span>
              <h2>{monthName(index)}</h2>
            </div>
            <div className="festival-month-list">
              {festivals
                .filter((festival) => festivalDate(festival.date).month === index)
                .map((festival) => {
                  const date = festivalDate(festival.date);
                  const days = today?.[festival.name];
                  return (
                    <article className={`festival-entry ${days !== undefined && days < 0 ? "is-past" : ""} ${next?.name === festival.name ? "is-next" : ""}`} key={festival.name} id={festival.date}>
                      <div className="festival-date">
                        <span>{date.monthShort}</span>
                        <strong>{pad2(date.day)}</strong>
                      </div>
                      <div className="festival-entry-body">
                        <p className="festival-region">
                          {festival.region}
                          {days !== undefined && <b>{countdown(days)}</b>}
                        </p>
                        <h3>{festival.name}</h3>
                        <p>{festival.copy}</p>
                        <ul className="festival-flowers" aria-label="Traditional flowers">
                          {festival.flowers.map((flower) => (
                            <li key={flower}>{flower}</li>
                          ))}
                        </ul>
                        <div className="festival-suggested">
                          {festival.suggested.map((slug) => {
                            const product = bySlug(slug);
                            if (!product) return null;
                            const qty = quantityOf(product.id);
                            return (
                              <button key={slug} onClick={() => { addItem(product.id); ring("chime"); }} className={qty ? "in-cart" : ""}>
                                <Plus size={12} /> {product.name} <span>{qty ? `In cart · ${qty}` : formatPrice(product.price)}</span>
                              </button>
                            );
                          })}
                        </div>
                        <Link className="text-link" href={festivalEnquiryHref(festival)}>
                          Plan your flowers <ArrowRight size={14} />
                        </Link>
                      </div>
                    </article>
                  );
                })}
            </div>
          </div>
        ))}
        <p className="festival-disclaimer">✳ Many festivals follow the lunar calendar, so dates can shift by a day depending on your location. Please confirm with your temple.</p>
      </section>

      <section className="festival-image container-wide" style={{ backgroundImage: `url(${IMAGES.celebration})` }}>
        <div>
          <p className="kicker">Planning something bigger?</p>
          <h3>
            Temple decorations,
            <br />
            <em>community celebrations.</em>
          </h3>
          <Link className="button button-ivory" href="/enquiry?type=Festival%20flowers">
            Enquire for a festival <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
