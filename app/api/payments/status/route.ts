import { NextResponse } from "next/server";
import { getCustomerSession } from "@/lib/customer-auth";
import { emailsMatch } from "@/lib/customers";
import { isPaidStatus, mockPayments, pollPaynow } from "@/lib/paynow";
import { prisma } from "@/lib/prisma";
import { markBookingPaid } from "@/lib/rental";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const reference = searchParams.get("ref");
  if (!reference) return NextResponse.json({ error: "Missing reference." }, { status: 400 });

  const booking = await prisma.booking.findUnique({ where: { reference } });
  if (!booking) return NextResponse.json({ error: "Booking not found." }, { status: 404 });

  if (booking.status === "paid" || booking.status === "on_hire" || booking.status === "completed") {
    return NextResponse.json({ status: booking.status, paid: true });
  }
  if (booking.status === "cancelled") {
    return NextResponse.json({ status: "cancelled", paid: false });
  }

  if (mockPayments() && booking.paynowPollUrl === "mock") {
    const customerId = await getCustomerSession();
    const customer = customerId ? await prisma.customer.findUnique({ where: { id: customerId } }) : null;
    if (!customer || !emailsMatch(customer.email, booking.email)) {
      return NextResponse.json({ status: "pending", paid: false, login: !customerId }, { status: 401 });
    }
    try {
      await markBookingPaid(booking.id, booking.paymentMethod || "ecocash");
      return NextResponse.json({ status: "paid", paid: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Payment could not be confirmed.";
      return NextResponse.json({ status: "pending", paid: false, error: message }, { status: 409 });
    }
  }

  if (!booking.paynowPollUrl) {
    return NextResponse.json({ status: booking.status, paid: false });
  }

  try {
    const result = await pollPaynow(booking.paynowPollUrl);
    const paid = isPaidStatus(result.status);
    if (paid) {
      await markBookingPaid(booking.id, booking.paymentMethod || "card");
      return NextResponse.json({ status: "paid", paid: true });
    }
    return NextResponse.json({ status: result.status || booking.paynowStatus || "pending", paid: false });
  } catch {
    return NextResponse.json({ status: booking.paynowStatus || "pending", paid: false });
  }
}
