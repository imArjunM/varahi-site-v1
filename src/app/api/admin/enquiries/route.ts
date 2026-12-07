import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { adminListEnquiries } from "@/lib/admin-data";

const q = z.object({
  status: z.enum(["new", "contacted", "confirmed", "closed", "cancelled"]).optional(),
  q: z.string().max(60).optional(),
  page: z.coerce.number().int().min(1).optional(),
});

export async function GET(req: Request) {
  try { await requireAdmin(); } catch { return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); }
  const parsed = q.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!parsed.success) return NextResponse.json({ error: "Invalid query" }, { status: 400 });
  return NextResponse.json(await adminListEnquiries(parsed.data));
}
