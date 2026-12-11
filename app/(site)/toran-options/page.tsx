import type { Metadata } from "next";
import { ToranOptions } from "@/components/ToranOptions";

export const metadata: Metadata = { title: "Toran options", robots: { index: false, follow: false } };

export default function ToranOptionsPage() {
  return <ToranOptions />;
}
