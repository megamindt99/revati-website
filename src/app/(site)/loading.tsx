import { Mandala } from "@/components/icons";

export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading">
      <Mandala className="h-20 w-20 animate-spin text-gold-500 [animation-duration:3s]" />
    </div>
  );
}
