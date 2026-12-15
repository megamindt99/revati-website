"use client";

import { useSite } from "@/components/providers";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const { t } = useSite();
  return (
    <div className="container-x py-32 text-center">
      <h1 className="text-5xl font-bold">{t("err.title")}</h1>
      <p className="mx-auto mt-4 max-w-md text-ink/65">{t("err.text")}</p>
      <button onClick={reset} className="btn-primary mt-8">{t("err.retry")}</button>
    </div>
  );
}
