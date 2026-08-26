import { NextResponse } from "next/server";
import { isPaidStatus, parsePaynowUpdate, pollPaynow } from "@/lib/paynow";
import { prisma } from "@/lib/prisma";
import { markBookingPaid } from "@/lib/rental";

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const reference = searchParams.get("ref");
  if (!reference) return NextResponse.json({ error: "Missing reference." }, { status: 400 });

  const booking = await prisma.booking.findUnique({ where: { reference } });
  if (!booking) return NextResponse.json({ error: "Booking not found." }, { status: 404 });

  const raw = await req.text();

  try {
    let paid = false;
    if (raw) {
      paid = isPaidStatus(parsePaynowUpdate(raw).status);
    }
    if (!paid && booking.paynowPollUrl) {
      const polled = await pollPaynow(booking.paynowPollUrl);
      paid = isPaidStatus(polled.status);
    }
    if (paid) {
      await markBookingPaid(booking.id, booking.paymentMethod || "card");
    }
  } catch {
    if (booking.paynowPollUrl) {
      try {
        const polled = await pollPaynow(booking.paynowPollUrl);
        if (isPaidStatus(polled.status)) {
          await markBookingPaid(booking.id, booking.paymentMethod || "card");
        }
      } catch {
        /* Paynow will retry the result URL */
      }
    }
  }

  return new NextResponse("OK", { status: 200 });
}
