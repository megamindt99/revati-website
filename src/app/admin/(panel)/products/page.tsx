import { repo } from "@/lib/db";
import { ProductTable } from "@/components/admin/product-table";
import Link from "next/link";
import { Plus } from "lucide-react";

export const metadata = { title: "Products" };

export default async function ProductsAdmin({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [products, categories] = await Promise.all([repo.listProducts(), repo.listCategories()]);
  const saved = (await searchParams).saved;
  products.sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true }));
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">Products</h1>
          <p className="text-ink/60">{products.length} products · change availability and featured status inline.</p>
        </div>
        <Link href="/admin/products/new" className="btn-primary">
          <Plus className="h-4 w-4" /> Add product
        </Link>
      </div>
      {saved && <p className="mt-4 rounded-xl bg-leaf-500/10 px-4 py-3 text-sm font-medium text-leaf-700">Product saved. Changes are live on the website.</p>}
      <ProductTable products={products} categories={categories} />
    </div>
  );
}
