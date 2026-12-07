"use server";
import { redirect } from "next/navigation";
import { loginSchema } from "@/lib/validations";
import { createSession, destroySession } from "@/lib/auth";
import { DEMO_ADMIN } from "@/data/mock-data";

export async function login(_: unknown, formData: FormData): Promise<{ error?: string }> {
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: "Enter your email and password." };
  const { email, password } = parsed.data;
  if (email.toLowerCase() !== DEMO_ADMIN.email || password !== DEMO_ADMIN.password) return { error: "Incorrect email or password." };
  await createSession({ sub: "demo", email: DEMO_ADMIN.email, role: "owner" });
  const next = String(formData.get("next") || "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}
