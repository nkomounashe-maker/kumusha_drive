import { NextResponse } from "next/server";
import { getCustomerSession } from "@/lib/customer-auth";
import { emailsMatch } from "@/lib/customers";
import {
  initiateCardPayment,
  initiateEcoCashPayment,
  mockPayments,
  paynowConfigured,
  paynowErrorMessage,
} from "@/lib/paynow";
import { prisma } from "@/lib/prisma";
import { findBlockingOverlap } from "@/lib/rental";

async function requirePayer(booking: { id: string; email: string }) {
  const customerId = await getCustomerSession();
  if (!customerId) {
    return { error: NextResponse.json({ error: "Log in with your account before paying.", login: true }, { status: 401 }) };
  }
  const customer = await prisma.customer.findUnique({ where: { id: customerId } });
  if (!customer || !emailsMatch(customer.email, booking.email)) {
    return {
      error: NextResponse.json(
        { error: "Pay from the account registered with this booking email. That is how we track the hire and any disputes." },
        { status: 403 },
      ),
    };
  }
  await prisma.booking.update({ where: { id: booking.id }, data: { customerId: customer.id } });
  return { customer };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const reference = String(body.reference || "");
    const method = String(body.method || "");
    const phone = String(body.phone || "");

    if (!reference || !["ecocash", "card"].includes(method)) {
      return NextResponse.json({ error: "Choose EcoCash or card." }, { status: 400 });
    }

    const booking = await prisma.booking.findUnique({
      where: { reference },
      include: { vehicle: true },
    });
    if (!booking) return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    if (booking.status === "cancelled") {
      return NextResponse.json({ error: "This reservation was cancelled." }, { status: 400 });
    }
    if (booking.status === "paid" || booking.status === "on_hire" || booking.status === "completed") {
      return NextResponse.json({ alreadyPaid: true, status: booking.status });
    }

    const clash = await findBlockingOverlap(
      booking.vehicleId,
      booking.pickupDate,
      booking.dropoffDate,
      booking.id,
    );
    if (clash) {
      return NextResponse.json(
        { error: "Someone already paid for these dates. Pay did not go through — the car is guaranteed to them." },
        { status: 409 },
      );
    }

    const payer = await requirePayer(booking);
    if ("error" in payer && payer.error) return payer.error;

    if (mockPayments()) {
      if (method === "card") {
        await prisma.booking.update({
          where: { id: booking.id },
          data: { paynowPollUrl: "mock", paynowStatus: "pending", paymentMethod: "card" },
        });
        return NextResponse.json({
          mock: true,
          redirectUrl: `/api/payments/mock-complete?ref=${encodeURIComponent(booking.reference)}&method=card`,
        });
      }

      await prisma.booking.update({
        where: { id: booking.id },
        data: { paynowPollUrl: "mock", paynowStatus: "pending", paymentMethod: "ecocash" },
      });
      return NextResponse.json({
        mock: true,
        instructions: `A test EcoCash prompt was sent to ${booking.phone}. Approve it, then this page will confirm payment.`,
      });
    }

    if (!paynowConfigured()) {
      return NextResponse.json(
        { error: "Online payments are not configured yet. Call us to complete payment." },
        { status: 503 },
      );
    }

    const description = `${booking.vehicle.name} hire`;

    if (method === "card") {
      const response = await initiateCardPayment({
        reference: booking.reference,
        email: booking.email,
        description,
        amountUsd: booking.totalUsd,
      });
      if (!response.success || !response.redirectUrl) {
        return NextResponse.json(
          { error: paynowErrorMessage(response.error, "Could not start card payment.") },
          { status: 502 },
        );
      }
      await prisma.booking.update({
        where: { id: booking.id },
        data: {
          paynowPollUrl: response.pollUrl || "",
          paynowStatus: "pending",
          paymentMethod: "card",
        },
      });
      return NextResponse.json({ redirectUrl: response.redirectUrl });
    }

    const response = await initiateEcoCashPayment({
      reference: booking.reference,
      email: booking.email,
      description,
      amountUsd: booking.totalUsd,
      phone: phone || booking.phone,
    });
    if (!response.success) {
      return NextResponse.json(
        { error: paynowErrorMessage(response.error, "Could not start EcoCash payment. Use an Econet number.") },
        { status: 502 },
      );
    }
    await prisma.booking.update({
      where: { id: booking.id },
      data: {
        paynowPollUrl: response.pollUrl || "",
        paynowStatus: "pending",
        paymentMethod: "ecocash",
      },
    });
    return NextResponse.json({
      instructions: response.instructions || "Check your phone and enter your EcoCash PIN.",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unable to start payment.";
    if (message.includes("already paid")) {
      return NextResponse.json({ error: message }, { status: 409 });
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
