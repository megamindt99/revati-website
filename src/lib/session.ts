import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySessionToken } from "./auth";

export async function isAdmin() {
  const jar = await cookies();
  return verifySessionToken(jar.get(SESSION_COOKIE)?.value);
}

/** Defence in depth: every admin server action calls this, not just middleware. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
