"use server";
import { z } from "zod";
import { settingsSchema } from "@/lib/validations";
import { adminMutation } from "./_util";

export async function saveSettings(input: z.input<typeof settingsSchema>) {
  return adminMutation(() => { settingsSchema.parse(input); });
}
