import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password required." }, { status: 400 });
  }
  const user = await prisma.adminUser.findUnique({ where: { email: String(email).toLowerCase() } });
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }
  const ok = await bcrypt.compare(String(password), user.passwordHash);
  if (!ok) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }
  await createAdminSession(user.id);
  return NextResponse.json({ ok: true });
}
