/**
 * The visitor's IP, for rate limiting. Never trusts the *first* X-Forwarded-For entry,
 * because the visitor can write anything there to dodge the limits.
 *  - Netlify sets x-nf-client-connection-ip at its edge (the client cannot override it).
 *  - Vercel overwrites x-real-ip with the real address.
 *  - Otherwise the LAST X-Forwarded-For entry is the one added by our own proxy.
 */
export function clientIp(h: Headers): string {
  const xff = h.get("x-forwarded-for");
  return (
    h.get("x-nf-client-connection-ip") ??
    (process.env.VERCEL ? h.get("x-real-ip") : null) ??
    (xff ? xff.split(",").at(-1)!.trim() : null) ??
    "local"
  );
}
