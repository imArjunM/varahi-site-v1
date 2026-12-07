"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, FolderTree, Inbox, LayoutDashboard, LogOut, Package, Settings } from "lucide-react";
import { logout } from "@/actions/auth";
import { Wordmark } from "@/components/shared/Wordmark";
import { cn } from "@/components/shared/cn";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminNav({ email }: { email: string }) {
  const path = usePathname();
  return (
    <>
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-charcoal/10 bg-white px-4 py-6 lg:flex">
        <Link href="/admin/dashboard" className="px-2"><Wordmark size="sm" /></Link>
        <p className="mt-1 px-2 text-[11px] uppercase tracking-widest text-charcoal/45">Admin</p>
        <nav className="mt-8 flex-1 space-y-1">
          {links.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className={cn("flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium", path.startsWith(href) ? "bg-maroon text-ivory" : "text-charcoal/70 hover:bg-cream")}>
              <Icon className="size-[18px]" /> {label}
            </Link>
          ))}
        </nav>
        <Link href="/" target="_blank" className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm text-charcoal/70 hover:bg-cream"><ExternalLink className="size-[18px]" /> View store</Link>
        <form action={logout} className="mt-2 border-t border-charcoal/10 pt-3">
          <p className="truncate px-3 pb-2 text-xs text-charcoal/50">{email}</p>
          <button className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-charcoal/70 hover:bg-cream"><LogOut className="size-[18px]" /> Sign out</button>
        </form>
      </aside>

      {/* Mobile */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-charcoal/10 bg-white px-4 lg:hidden">
        <Wordmark size="sm" />
        <form action={logout}><button aria-label="Sign out" className="grid size-11 place-items-center"><LogOut className="size-5" /></button></form>
      </header>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-charcoal/10 bg-white pb-safe lg:hidden">
        {links.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={cn("flex h-16 flex-col items-center justify-center gap-1 text-[10px] font-medium", path.startsWith(href) ? "text-maroon" : "text-charcoal/55")}>
            <Icon className="size-5" /> {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
