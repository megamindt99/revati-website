"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, FolderTree, Images, Inbox, LayoutDashboard, LogOut, Package, Settings } from "lucide-react";
import { logoutAction } from "@/lib/actions";
import { Logo } from "../logo";

const LINKS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/settings", label: "Banners & Settings", icon: Settings },
];

export function AdminSidebar({ newEnquiries }: { newEnquiries: number }) {
  const path = usePathname();
  const active = (h: string) => (h === "/admin" ? path === h : path.startsWith(h));
  return (
    <aside className="border-b border-gold-200 bg-cream-50 lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between p-4 lg:block lg:p-6">
        <Logo />
        <p className="mt-1 hidden text-[11px] font-semibold uppercase tracking-widest text-ink/40 lg:block">Admin panel</p>
      </div>
      <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:px-4" aria-label="Admin">
        {LINKS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              active(href) ? "bg-maroon-700 text-cream-50" : "text-ink/70 hover:bg-gold-50 hover:text-maroon-700"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
            {href === "/admin/enquiries" && newEnquiries > 0 && (
              <span className="ml-auto rounded-full bg-rani-500 px-2 py-0.5 text-[10px] font-bold text-white">{newEnquiries}</span>
            )}
          </Link>
        ))}
      </nav>
      <div className="hidden space-y-1 p-4 lg:absolute lg:inset-x-0 lg:bottom-0 lg:block">
        <a href="/" target="_blank" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink/60 hover:bg-gold-50">
          <ExternalLink className="h-4 w-4" /> View website
        </a>
        <form action={logoutAction}>
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink/60 hover:bg-maroon-50 hover:text-maroon-700">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
