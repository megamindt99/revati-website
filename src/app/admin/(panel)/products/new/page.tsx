import { repo } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "Add product" };

export default async function NewProduct() {
  const [categories, products] = await Promise.all([repo.listCategories(), repo.listProducts()]);
  const maxNum = products.reduce((m, p) => Math.max(m, Number(p.code.replace(/\D/g, "")) || 0), 0);
  return (
    <div>
      <h1 className="mb-6 text-4xl font-bold">Add product</h1>
      <ProductForm categories={categories} nextCode={`R-${String(maxNum + 1).padStart(2, "0")}`} />
    </div>
  );
}
