import { repo, usingSupabase } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { AdminSidebar } from "@/components/admin/sidebar";
import { logoutAction } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const newCount = (await repo.listEnquiries()).filter((e) => e.status === "new").length;
  return (
    <div className="min-h-screen bg-cream-100">
      <AdminSidebar newEnquiries={newCount} />
      <div className="lg:pl-64">
        <div className="flex items-center justify-between border-b border-gold-200/70 bg-cream-50/70 px-5 py-2 text-xs text-ink/50 sm:px-8">
          <span>
            Data store: <strong className="text-maroon-700">{usingSupabase ? "Supabase (PostgreSQL)" : "Local JSON (development)"}</strong>
          </span>
          <form action={logoutAction} className="lg:hidden">
            <button className="font-medium text-maroon-700">Sign out</button>
          </form>
        </div>
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">{children}</div>
      </div>
    </div>
  );
}
