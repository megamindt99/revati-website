import { repo } from "@/lib/db";
import { CategoryManager } from "@/components/admin/category-manager";

export const metadata = { title: "Categories" };

export default async function CategoriesAdmin() {
  const [categories, products] = await Promise.all([repo.listCategories(), repo.listProducts()]);
  const counts: Record<string, number> = {};
  for (const p of products) counts[p.categoryId] = (counts[p.categoryId] ?? 0) + 1;
  return (
    <div>
      <h1 className="text-4xl font-bold">Categories</h1>
      <p className="mb-6 text-ink/60">Organise products into collections shown on the shop and homepage.</p>
      <CategoryManager categories={categories} counts={counts} />
    </div>
  );
}
