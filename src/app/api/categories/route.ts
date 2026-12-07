import { NextResponse } from "next/server";
import { getCategories } from "@/lib/data";

export async function GET() {
  return NextResponse.json(await getCategories(), { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } });
}
