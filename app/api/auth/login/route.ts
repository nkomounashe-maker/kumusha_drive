import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createCustomerSession, normalizeEmail } from "@/lib/customer-auth";
import { claimCustomerBookings } from "@/lib/customers";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();
  const email = normalizeEmail(String(body.email || ""));
  const password = String(body.password || "");
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const customer = await prisma.customer.findUnique({ where: { email } });
  if (!customer) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }
  const ok = await bcrypt.compare(password, customer.passwordHash);
  if (!ok) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  await createCustomerSession(customer.id);
  await claimCustomerBookings(customer.id, email);
  return NextResponse.json({ ok: true, name: customer.name });
}
