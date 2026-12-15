import { repo } from "@/lib/db";
import { GalleryManager } from "@/components/admin/gallery-manager";

export const metadata = { title: "Gallery" };

export default async function GalleryAdmin() {
  const items = await repo.listGallery();
  return (
    <div>
      <h1 className="text-4xl font-bold">Gallery</h1>
      <p className="mb-6 text-ink/60">Upload festival photos, close-ups, craftsmanship shots and customer photos.</p>
      <GalleryManager items={items} />
    </div>
  );
}
