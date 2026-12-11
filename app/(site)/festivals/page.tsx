import type { Metadata } from "next";
import { FestivalCalendar } from "@/components/FestivalCalendar";

export const metadata: Metadata = {
  title: "Festival calendar",
  description: "South Indian festivals through the year, with the flowers, garlands and offerings Varahi Flowers prepares for each.",
};

export default function FestivalsPage() {
  return <FestivalCalendar />;
}
