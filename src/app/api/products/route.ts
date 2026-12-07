import { NextResponse } from "next/server";
import { z } from "zod";
import { getProducts } from "@/lib/data";

const query = z.object({
  q: z.string().max(60).optional(),
  category: z.string().max(80).optional(),
  sort: z.enum(["popular", "price-asc", "price-desc", "newest"]).optional(),
  availability: z.enum(["available", "in_stock", "low_stock", "out_of_stock", "made_to_order"]).optional(),
  page: z.coerce.number().int().min(1).max(100).optional(),
  limit: z.coerce.number().int().min(1).max(60).optional(),
});

export async function GET(req: Request) {
  const parsed = query.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!parsed.success) return NextResponse.json({ error: "Invalid query" }, { status: 400 });
  const data = await getProducts(parsed.data);
  return NextResponse.json(data, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
}
