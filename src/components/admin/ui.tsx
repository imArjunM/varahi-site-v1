import type { EnquiryStatus } from "@/types";
import { cn } from "@/components/shared/cn";

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-charcoal/60">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-2xl border border-charcoal/8 bg-white", className)}>{children}</div>;
}

const tone: Record<EnquiryStatus, string> = {
  new: "bg-maroon text-ivory",
  contacted: "bg-gold/20 text-[#6d5320]",
  confirmed: "bg-leaf/15 text-leaf",
  closed: "bg-charcoal/10 text-charcoal/60",
  cancelled: "bg-charcoal/5 text-charcoal/40 line-through",
};
export function EnquiryStatusBadge({ status }: { status: EnquiryStatus }) {
  return <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize", tone[status])}>{status}</span>;
}
