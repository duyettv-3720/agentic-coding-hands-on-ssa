"use server";

import { cookies } from "next/headers";
import type { Locale } from "@/types/i18n";

export async function setLocaleCookie(locale: Locale) {
  const cookieStore = await cookies();
  cookieStore.set("locale", locale, { path: "/", maxAge: 31536000 });
}
