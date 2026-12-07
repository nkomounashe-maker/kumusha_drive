import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getCustomerSession } from "@/lib/customer-auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const message = String(body.message || "").trim();
  if (!message) return NextResponse.json({ error: "Message is required." }, { status: 400 });

  const ticket = await prisma.ticket.findUnique({ where: { id } });
  if (!ticket) return NextResponse.json({ error: "Ticket not found." }, { status: 404 });

  const staffId = await getAdminSession();
  const customerId = await getCustomerSession();

  if (staffId) {
    await prisma.ticketMessage.create({
      data: { ticketId: id, body: message, fromStaff: true },
    });
    await prisma.ticket.update({
      where: { id },
      data: { status: body.close ? "closed" : "open" },
    });
    return NextResponse.json({ ok: true });
  }

  if (!customerId || ticket.customerId !== customerId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (ticket.status === "closed") {
    return NextResponse.json({ error: "This ticket is closed." }, { status: 400 });
  }

  await prisma.ticketMessage.create({
    data: { ticketId: id, body: message, fromStaff: false },
  });
  return NextResponse.json({ ok: true });
}
