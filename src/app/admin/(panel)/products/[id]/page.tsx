import { notFound } from "next/navigation";
import { repo } from "@/lib/db";
import { ProductForm } from "@/components/admin/product-form";

export const metadata = { title: "Edit product" };

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const [product, categories] = await Promise.all([repo.getProduct((await params).id), repo.listCategories()]);
  if (!product) notFound();
  return (
    <div>
      <p className="text-sm font-bold text-gold-600">{product.code}</p>
      <h1 className="mb-6 text-4xl font-bold">Edit {product.name}</h1>
      <ProductForm product={product} categories={categories} />
    </div>
  );
}
