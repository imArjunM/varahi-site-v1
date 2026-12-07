"use server";
import { z } from "zod";
import { productSchema, stockStatus, type ProductInput } from "@/lib/validations";
import { adminMutation } from "./_util";

export async function createProduct(input: ProductInput) {
  return adminMutation(() => { productSchema.parse(input); return { id: "" }; });
}
export async function updateProduct(productId: string, input: ProductInput) {
  return adminMutation(() => { productSchema.parse(input); return { id: productId }; });
}
export async function updatePrice(productId: string, price: number) {
  return adminMutation(() => { z.number().min(0).max(1_000_000).parse(price); });
}
export async function updateStock(productId: string, status: string) {
  return adminMutation(() => { stockStatus.parse(status); });
}
export async function setActive(productId: string, isActive: boolean) {
  return adminMutation(() => { z.boolean().parse(isActive); });
}
export async function duplicateProduct(productId: string) {
  return adminMutation(() => ({ id: productId }));
}
export async function deleteProduct(productId: string) {
  return adminMutation(() => { z.string().parse(productId); });
}

const bulkSchema = z.object({
  ids: z.array(z.string()).min(1).max(500),
  mode: z.enum(["percent", "amount", "set"]),
  value: z.number().min(-100000).max(1000000),
  round: z.boolean().default(true),
});
export async function bulkUpdatePrices(input: z.infer<typeof bulkSchema>) {
  return adminMutation(() => ({ updated: bulkSchema.parse(input).ids.length }));
}
