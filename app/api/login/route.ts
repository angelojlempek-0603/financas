import { NextResponse } from "next/server";
import { COOKIE, checkPassword, sessionToken } from "@/lib/auth";

export async function POST(req: Request) {
  const form = await req.formData();
  const ok = checkPassword(String(form.get("password") || ""));
  const url = new URL(ok ? "/" : "/login?erro=1", req.url);
  const res = NextResponse.redirect(url, 303);
  if (ok)
    res.cookies.set(COOKIE, sessionToken(), {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30,
    });
  return res;
}
