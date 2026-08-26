import { NextResponse } from "next/server";
import { mockPayments } from "@/lib/paynow";
import { prisma } from "@/lib/prisma";
import { markBookingPaid } from "@/lib/rental";

export async function GET(req: Request) {
  if (!mockPayments()) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const { searchParams } = new URL(req.url);
  const reference = searchParams.get("ref");
  const method = searchParams.get("method") || "card";
  if (!reference) return NextResponse.redirect(new URL("/book", req.url));

  const booking = await prisma.booking.findUnique({ where: { reference } });
  if (!booking) return NextResponse.redirect(new URL("/book", req.url));

  try {
    await markBookingPaid(booking.id, method);
  } catch {
    /* overlap — confirmation page will explain */
  }

  return NextResponse.redirect(new URL(`/book/confirmation?ref=${encodeURIComponent(reference)}`, req.url));
}
