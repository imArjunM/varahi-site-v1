"use server";
import { z } from "zod";
import { categorySchema } from "@/lib/validations";
import { adminMutation } from "./_util";

export async function saveCategory(categoryId: string | null, input: z.input<typeof categorySchema>) {
  return adminMutation(() => { categorySchema.parse(input); return { id: categoryId ?? "new" }; });
}
export async function deleteCategory(categoryId: string) {
  return adminMutation(() => { z.string().parse(categoryId); });
}
