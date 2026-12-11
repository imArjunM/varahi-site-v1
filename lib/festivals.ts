"use client";

import { useEffect, useState } from "react";
import { festivalDate, festivals, type Festival } from "./data";

const startOfToday = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
};

/** Whole days from today until the festival (negative once it has passed). */
export const daysUntil = (festival: Festival) => Math.round((festivalDate(festival.date).date.getTime() - startOfToday().getTime()) / 86_400_000);

/**
 * Festivals from today onwards. The first render uses the calendar order so
 * server and client HTML match; the real "today" is applied after mount.
 */
export function useUpcomingFestivals(count?: number) {
  const [list, setList] = useState<Festival[]>(count ? festivals.slice(0, count) : festivals);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const upcoming = festivals.filter((festival) => daysUntil(festival) >= 0);
    const source = upcoming.length ? upcoming : festivals;
    setList(count ? source.slice(0, count) : source);
    setMounted(true);
  }, [count]);
  return { list, mounted };
}

export const festivalEnquiryHref = (festival: Festival) => `/enquiry?type=${encodeURIComponent("Festival flowers")}&festival=${encodeURIComponent(festival.name)}&date=${festival.date}`;
