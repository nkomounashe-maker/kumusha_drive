import { NextResponse } from "next/server";
import { getCustomerSession } from "@/lib/customer-auth";
import { emailsMatch } from "@/lib/customers";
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

  const confirmation = `/book/confirmation?ref=${encodeURIComponent(reference)}`;
  const booking = await prisma.booking.findUnique({ where: { reference } });
  if (!booking) return NextResponse.redirect(new URL("/book", req.url));

  const customerId = await getCustomerSession();
  if (!customerId) {
    return NextResponse.redirect(
      new URL(`/account/login?next=${encodeURIComponent(confirmation)}`, req.url),
    );
  }
  const customer = await prisma.customer.findUnique({ where: { id: customerId } });
  if (!customer || !emailsMatch(customer.email, booking.email)) {
    return NextResponse.redirect(new URL(confirmation, req.url));
  }

  try {
    await markBookingPaid(booking.id, method);
  } catch {
    /* overlap — confirmation page will explain */
  }

  return NextResponse.redirect(new URL(confirmation, req.url));
}
