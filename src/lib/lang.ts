import "server-only";
import { cookies } from "next/headers";
import { LANG_COOKIE, translator, type Lang } from "./i18n";

export async function getLang(): Promise<Lang> {
  return (await cookies()).get(LANG_COOKIE)?.value === "mr" ? "mr" : "en";
}

export async function getT() {
  const lang = await getLang();
  return { lang, t: translator(lang) };
}
