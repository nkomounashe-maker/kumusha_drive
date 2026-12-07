import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { createCustomerSession, normalizeEmail } from "@/lib/customer-auth";
import { claimCustomerBookings } from "@/lib/customers";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const body = await req.json();
  const name = String(body.name || "").trim();
  const email = normalizeEmail(String(body.email || ""));
  const phone = String(body.phone || "").trim();
  const password = String(body.password || "");

  if (!name || !email || !password) {
    return NextResponse.json({ error: "Name, email and password are required." }, { status: 400 });
  }
  if (!email.includes("@")) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters." }, { status: 400 });
  }

  const existing = await prisma.customer.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "An account with that email already exists. Log in instead." }, { status: 409 });
  }

  const customer = await prisma.customer.create({
    data: {
      name,
      email,
      phone,
      passwordHash: await bcrypt.hash(password, 10),
    },
  });
  await createCustomerSession(customer.id);
  await claimCustomerBookings(customer.id, email);
  return NextResponse.json({ ok: true, name: customer.name });
}
