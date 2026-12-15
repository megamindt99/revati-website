import Link from "next/link";
import { ArrowRight, Inbox, Package, PackageX, Plus, Star } from "lucide-react";
import { repo, usingSupabase } from "@/lib/db";
import { importStarterCatalogueAction } from "@/lib/actions";

export const metadata = { title: "Dashboard" };

export default async function Dashboard() {
  const [products, enquiries, categories] = await Promise.all([repo.listProducts(), repo.listEnquiries(), repo.listCategories()]);
  const week = Date.now() - 7 * 864e5;
  const stats = [
    { label: "Products", value: products.length, icon: Package, href: "/admin/products" },
    { label: "New enquiries", value: enquiries.filter((e) => e.status === "new").length, icon: Inbox, href: "/admin/enquiries?status=new" },
    { label: "Enquiries (7 days)", value: enquiries.filter((e) => Date.parse(e.createdAt) > week).length, icon: Star, href: "/admin/enquiries" },
    { label: "Unavailable", value: products.filter((p) => p.availability === "out_of_stock").length, icon: PackageX, href: "/admin/products" },
  ];

  const tally = new Map<string, { name: string; n: number }>();
  for (const e of enquiries) {
    const items = e.items?.length ? e.items : e.productCode ? [{ code: e.productCode, name: e.productName ?? "" }] : [];
    for (const i of items) tally.set(i.code, { name: i.name, n: (tally.get(i.code)?.n ?? 0) + 1 });
  }
  const top = [...tally.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 6);
  const max = top[0]?.[1].n ?? 1;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">Namaste 🙏</h1>
          <p className="text-ink/60">Here&apos;s what&apos;s happening at Revati Art and Crafts.</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary">
          <Plus className="h-4 w-4" /> Add product
        </Link>
      </div>

      {usingSupabase && products.length === 0 && (
        <form action={importStarterCatalogueAction} className="card mt-8 flex flex-wrap items-center justify-between gap-4 border-gold-300 bg-gold-50 p-6">
          <div>
            <h2 className="text-2xl font-semibold">Your Supabase database is empty</h2>
            <p className="text-sm text-ink/60">Import the starter catalogue: 6 collections, 25 products (English &amp; मराठी), gallery and settings. You can edit everything afterwards.</p>
          </div>
          <button className="btn-primary">Import starter catalogue</button>
        </form>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href} className="card p-5 transition hover:-translate-y-0.5 hover:shadow-lift">
            <Icon className="h-5 w-5 text-gold-600" />
            <p className="mt-3 font-display text-4xl font-bold text-maroon-800">{value}</p>
            <p className="text-sm text-ink/60">{label}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Recent enquiries</h2>
            <Link href="/admin/enquiries" className="flex items-center gap-1 text-sm font-medium text-maroon-700 hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {enquiries.length === 0 ? (
            <p className="mt-6 text-sm text-ink/55">No enquiries yet. Every WhatsApp button click and contact-form submission on the website is logged here.</p>
          ) : (
            <ul className="mt-4 divide-y divide-gold-200/60">
              {enquiries.slice(0, 8).map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-maroon-800">
                      {e.productName ? `${e.productName} (${e.productCode})` : e.items?.length ? `${e.items.length} products (list)` : e.name || "Website visitor"}
                    </p>
                    <p className="text-xs capitalize text-ink/50">
                      {e.type} enquiry · {new Date(e.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                    </p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${e.status === "new" ? "bg-rani-500/10 text-rani-600" : "bg-cream-200 text-ink/60"}`}>{e.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-6">
          <h2 className="text-2xl font-semibold">Most enquired</h2>
          {top.length === 0 ? (
            <p className="mt-6 text-sm text-ink/55">Product popularity appears here once enquiries arrive.</p>
          ) : (
            <ul className="mt-5 space-y-3">
              {top.map(([code, { name, n }]) => (
                <li key={code}>
                  <div className="flex justify-between text-sm">
                    <span className="truncate">
                      <strong className="text-maroon-700">{code}</strong> {name}
                    </span>
                    <span className="font-semibold">{n}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-cream-200">
                    <div className="h-full rounded-full bg-gradient-to-r from-gold-400 to-maroon-600" style={{ width: `${(n / max) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
          <h3 className="mt-8 font-sans text-xs font-semibold uppercase tracking-wider text-ink/50">Products per category</h3>
          <ul className="mt-3 space-y-1.5 text-sm">
            {categories.map((c) => (
              <li key={c.id} className="flex justify-between">
                <span className="text-ink/70">{c.name}</span>
                <span className="font-semibold">{products.filter((p) => p.categoryId === c.id).length}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
