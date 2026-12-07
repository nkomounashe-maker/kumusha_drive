import { NextResponse } from "next/server";
import { getCustomerSession } from "@/lib/customer-auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const customerId = await getCustomerSession();
  if (!customerId) return NextResponse.json({ error: "Log in to open a support ticket." }, { status: 401 });

  const body = await req.json();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();
  const bookingId = body.bookingId ? String(body.bookingId) : "";

  if (!subject || !message) {
    return NextResponse.json({ error: "Subject and message are required." }, { status: 400 });
  }

  if (bookingId) {
    const booking = await prisma.booking.findFirst({
      where: { id: bookingId, customerId },
    });
    if (!booking) {
      return NextResponse.json({ error: "That booking is not on your account." }, { status: 403 });
    }
  }

  const ticket = await prisma.ticket.create({
    data: {
      customerId,
      bookingId: bookingId || null,
      subject,
      messages: { create: { body: message, fromStaff: false } },
    },
  });

  return NextResponse.json({ id: ticket.id });
}
