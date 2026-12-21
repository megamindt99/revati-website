import { NextResponse } from "next/server";
import { repo, newId } from "@/lib/db";
import type { Enquiry, EnquiryType } from "@/lib/types";
import { clientIp } from "@/lib/client-ip";

const TYPES: EnquiryType[] = ["product", "general", "custom", "delivery", "cart", "contact"];
const hits = new Map<string, number[]>();
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : undefined);

/** Logs a customer enquiry (WhatsApp click or contact form) for the admin dashboard. */
export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 20) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const type = body.type as EnquiryType;
  if (!TYPES.includes(type)) return NextResponse.json({ error: "Invalid type" }, { status: 400 });

  const items = Array.isArray(body.items)
    ? body.items.slice(0, 50).map((i: Record<string, unknown>) => ({
        code: clip(i.code, 20) ?? "",
        name: clip(i.name, 120) ?? "",
        qty: Math.min(99, Math.max(1, Number(i.qty) || 1)),
      }))
    : undefined;

  const enquiry: Enquiry = {
    id: newId("enq"),
    type,
    productCode: clip(body.productCode, 20),
    productName: clip(body.productName, 120),
    items,
    name: clip(body.name, 80),
    phone: clip(body.phone, 20),
    city: clip(body.city, 60),
    message: clip(body.message, 2000) ?? "",
    source: clip(body.source, 200) ?? "",
    status: "new",
    createdAt: new Date().toISOString(),
  };
  try {
    await repo.addEnquiry(enquiry);
  } catch (e) {
    console.error("Failed to store enquiry", e);
    return NextResponse.json({ error: "Could not save" }, { status: 500 });
  }
  return NextResponse.json({ ok: true, id: enquiry.id });
}
