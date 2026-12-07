import { NextResponse } from "next/server";
import { calculateTotal, daysBetween, generateReference } from "@/lib/pricing";
import { getCustomerSession, normalizeEmail } from "@/lib/customer-auth";
import { emailsMatch } from "@/lib/customers";
import { prisma } from "@/lib/prisma";
import { findBlockingOverlap } from "@/lib/rental";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      vehicleSlug,
      rentalType,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      dropoffDate,
      customerName,
      email,
      phone,
      licenceNumber,
      notes,
    } = body as Record<string, string>;

    if (
      !vehicleSlug ||
      !rentalType ||
      !pickupLocation ||
      !dropoffLocation ||
      !pickupDate ||
      !pickupTime ||
      !dropoffDate ||
      !customerName ||
      !email ||
      !phone ||
      !licenceNumber
    ) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }

    const pickup = new Date(pickupDate);
    const dropoff = new Date(dropoffDate);
    if (Number.isNaN(pickup.getTime()) || Number.isNaN(dropoff.getTime()) || dropoff < pickup) {
      return NextResponse.json({ error: "Drop-off date must be on or after pick-up date." }, { status: 400 });
    }

    const vehicle = await prisma.vehicle.findUnique({ where: { slug: vehicleSlug } });
    if (!vehicle || !vehicle.available) {
      return NextResponse.json({ error: "That vehicle is not available." }, { status: 400 });
    }

    const overlap = await findBlockingOverlap(vehicle.id, pickup, dropoff);
    if (overlap) {
      return NextResponse.json(
        {
          error:
            "This vehicle is already paid and guaranteed for those dates. Choose different dates or another car.",
        },
        { status: 409 },
      );
    }

    const days = daysBetween(pickup, dropoff);
    const totalUsd = calculateTotal(vehicle.dailyRateUsd, days, rentalType);

    const emailNorm = normalizeEmail(String(email || ""));
    const customerId = await getCustomerSession();
    const customer = customerId ? await prisma.customer.findUnique({ where: { id: customerId } }) : null;
    const linkedId = customer && emailsMatch(customer.email, emailNorm) ? customer.id : undefined;

    const booking = await prisma.booking.create({
      data: {
        reference: generateReference(),
        vehicleId: vehicle.id,
        customerId: linkedId,
        rentalType,
        pickupLocation,
        dropoffLocation,
        pickupDate: pickup,
        pickupTime,
        dropoffDate: dropoff,
        customerName,
        email: emailNorm,
        phone,
        licenceNumber,
        notes: notes || "",
        totalUsd,
        status: "pending",
      },
    });

    return NextResponse.json({ reference: booking.reference, id: booking.id });
  } catch {
    return NextResponse.json({ error: "Unable to save booking." }, { status: 500 });
  }
}
