import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return (
    <div className="lg:grid lg:grid-cols-[240px_1fr]">
      <AdminNav email={session.email} />
      <div className="min-w-0 pb-24 lg:pb-0">
        <div className="bg-gold/20 px-4 py-2 text-center text-xs font-medium text-[#6d5320]">Demo preview — try anything. Changes show on screen but aren&apos;t saved, and reset when you reload.</div>
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">{children}</div>
      </div>
    </div>
  );
}
