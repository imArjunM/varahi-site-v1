"use server";
import { z } from "zod";
import { adminMutation } from "./_util";

const schema = z.object({
  status: z.enum(["new", "contacted", "confirmed", "closed", "cancelled"]).optional(),
  adminNotes: z.string().max(2000).optional(),
});
export async function updateEnquiry(enquiryId: string, input: z.infer<typeof schema>) {
  return adminMutation(() => { schema.parse(input); });
}
