import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const COOKIE = "pf_session";

function secret() {
  return process.env.APP_PASSWORD || "";
}

export function passwordRequired() {
  return Boolean(secret());
}

export function sessionToken() {
  return createHmac("sha256", secret()).update("pluggy-finance-session-v1").digest("hex");
}

export function checkPassword(pw: string) {
  const a = Buffer.from(pw || "");
  const b = Buffer.from(secret());
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAuthed() {
  if (!passwordRequired()) return true;
  const c = (await cookies()).get(COOKIE)?.value;
  return c === sessionToken();
}
