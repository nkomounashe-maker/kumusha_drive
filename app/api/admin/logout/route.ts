import { NextResponse } from "next/server";
import { clearAdminSession } from "@/lib/auth";

export async function POST(req: Request) {
  await clearAdminSession();
  const res = NextResponse.redirect(new URL("/admin/login", req.url), 302);
  res.cookies.delete("kd_admin");
  return res;
}
