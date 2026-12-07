import { NextResponse } from "next/server";
import { clearOwnerSession } from "@/lib/owner-auth";

export async function POST(req: Request) {
  await clearOwnerSession();
  let next = "/owners/login";
  try {
    const form = await req.formData();
    const raw = String(form.get("next") || "/owners/login");
    if (raw.startsWith("/") && !raw.startsWith("//")) next = raw;
  } catch {
    /* no form body */
  }
  const res = NextResponse.redirect(new URL(next, req.url), 302);
  res.cookies.delete("kd_owner");
  return res;
}
