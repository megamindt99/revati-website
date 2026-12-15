"use client";

import { waLink, type WaIntent } from "@/lib/whatsapp";
import { useSite } from "./providers";
import { WhatsAppIcon } from "./icons";

/** Fire-and-forget enquiry log so the owner can track WhatsApp leads in the admin panel. */
export function logEnquiry(intent: WaIntent, extra: Record<string, unknown> = {}) {
  const body: Record<string, unknown> = { type: intent.type, source: typeof window !== "undefined" ? window.location.pathname : "", ...extra };
  if ("code" in intent && intent.code) {
    body.productCode = intent.code;
    body.productName = intent.name;
  }
  if (intent.type === "cart") body.items = intent.items;
  if (intent.type === "custom" && intent.details) body.message = intent.details;
  const payload = JSON.stringify(body);
  try {
    if (navigator.sendBeacon) navigator.sendBeacon("/api/enquiries", new Blob([payload], { type: "application/json" }));
    else fetch("/api/enquiries", { method: "POST", body: payload, headers: { "Content-Type": "application/json" }, keepalive: true });
  } catch {}
}

export function useWhatsApp() {
  const { whatsapp, lang } = useSite();
  return {
    href: (intent: WaIntent) => waLink(intent, whatsapp, lang),
    open: (intent: WaIntent, extra?: Record<string, unknown>) => {
      logEnquiry(intent, extra);
      window.open(waLink(intent, whatsapp, lang), "_blank", "noopener,noreferrer");
    },
  };
}

export function WhatsAppButton({
  intent,
  children,
  className = "btn-wa",
  iconClassName = "h-5 w-5",
  ariaLabel,
}: {
  intent: WaIntent;
  children?: React.ReactNode;
  className?: string;
  iconClassName?: string;
  ariaLabel?: string;
}) {
  const { whatsapp, lang, t } = useSite();
  return (
    <a
      href={waLink(intent, whatsapp, lang)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => logEnquiry(intent)}
      className={className}
      aria-label={ariaLabel}
    >
      <WhatsAppIcon className={iconClassName} />
      {children === undefined ? t("wa.enquire") : children}
    </a>
  );
}
