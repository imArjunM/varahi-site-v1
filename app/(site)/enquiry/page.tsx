import type { Metadata } from "next";
import { EnquiryView } from "@/components/EnquiryView";
import { enquiryTypes, serviceLocations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Make an enquiry",
  description: "Questions, custom orders, weddings, festivals or wholesale — send the Varahi Flowers team an enquiry.",
};

export default async function EnquiryPage({ searchParams }: { searchParams: Promise<{ type?: string; festival?: string; date?: string; location?: string }> }) {
  const { type, festival, date, location } = await searchParams;
  const initialType = enquiryTypes.find((item) => item.toLowerCase() === type?.toLowerCase()) ?? enquiryTypes[0];
  const validDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : "";
  // ?location=columbus picks the first service location that starts with it.
  const initialLocation = (location && serviceLocations.find((item) => item.toLowerCase().startsWith(location.toLowerCase()))) || "";
  return <EnquiryView initialType={initialType} festival={festival?.slice(0, 80) ?? ""} initialDate={validDate} initialLocation={initialLocation} />;
}
