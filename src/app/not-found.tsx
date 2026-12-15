import Link from "next/link";
import { Mandala } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-6 text-center">
      <Mandala className="pointer-events-none absolute h-[36rem] w-[36rem] animate-spin-slower text-gold-400/20" />
      <div className="relative">
        <p className="font-deva text-gold-600">माफ करा</p>
        <h1 className="mt-2 text-6xl font-bold">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-ink/65">The page you are looking for may have moved. Let&apos;s get you back to the colours.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn-primary">Go home</Link>
          <Link href="/shop" className="btn-outline">Browse designs</Link>
        </div>
      </div>
    </main>
  );
}
