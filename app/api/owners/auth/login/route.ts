import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { normalizeEmail } from "@/lib/customer-auth";
import { createOwnerSession } from "@/lib/owner-auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();
  const email = normalizeEmail(String(body.email || ""));
  const password = String(body.password || "");

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const owner = await prisma.owner.findUnique({ where: { email } });
  if (!owner || !(await bcrypt.compare(password, owner.passwordHash))) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  await createOwnerSession(owner.id);
  return NextResponse.json({ ok: true, name: owner.name });
}
