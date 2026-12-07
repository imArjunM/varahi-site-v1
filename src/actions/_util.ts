import "server-only";
import { requireAdmin } from "@/lib/auth";

export type ActionResult<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

/**
 * Demo mutation: checks the admin session, then pretends to save.
 * Nothing is stored — the UI updates on screen and resets on reload.
 */
export async function adminMutation<T>(fn: () => T | Promise<T>): Promise<ActionResult<T>> {
  try {
    await requireAdmin();
    await new Promise((r) => setTimeout(r, 250));
    return { ok: true, data: await fn() };
  } catch (e) {
    const err = e as Error;
    if (err.message === "UNAUTHORIZED") return { ok: false, error: "Your session has expired. Please sign in again." };
    return { ok: false, error: err.message || "Something went wrong" };
  }
}
