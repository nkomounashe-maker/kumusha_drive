import { NextResponse } from "next/server";
import { clearCustomerSession } from "@/lib/customer-auth";

export async function POST(req: Request) {
  await clearCustomerSession();
  let next = "/";
  try {
    const form = await req.formData();
    const raw = String(form.get("next") || "/");
    if (raw.startsWith("/") && !raw.startsWith("//")) next = raw;
  } catch {
    /* no form body */
  }
  const res = NextResponse.redirect(new URL(next, req.url), 302);
  res.cookies.delete("kd_customer");
  return res;
}
