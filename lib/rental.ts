import { prisma } from "@/lib/prisma";

export const BOOKING_STATUSES = ["pending", "paid", "on_hire", "completed", "cancelled"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const BLOCKING_STATUSES = ["paid", "on_hire"] as const;

export function overlapWhere(pickup: Date, dropoff: Date) {
  return {
    pickupDate: { lt: dropoff },
    dropoffDate: { gt: pickup },
  };
}

export async function findBlockingOverlap(
  vehicleId: string,
  pickup: Date,
  dropoff: Date,
  excludeId?: string,
) {
  return prisma.booking.findFirst({
    where: {
      vehicleId,
      status: { in: [...BLOCKING_STATUSES] },
      ...overlapWhere(pickup, dropoff),
      ...(excludeId ? { id: { not: excludeId } } : {}),
    },
  });
}

export async function markBookingPaid(bookingId: string, method: string) {
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new Error("Booking not found.");
  if (booking.status === "cancelled") throw new Error("This reservation was cancelled.");
  if (booking.status === "completed") throw new Error("This hire is already completed.");
  if (booking.status === "paid" || booking.status === "on_hire") return booking;

  const clash = await findBlockingOverlap(
    booking.vehicleId,
    booking.pickupDate,
    booking.dropoffDate,
    booking.id,
  );
  if (clash) {
    throw new Error("Someone already paid for these dates. This reservation is no longer available.");
  }

  const updated = await prisma.booking.update({
    where: { id: booking.id },
    data: {
      status: "paid",
      paidUsd: booking.totalUsd,
      paidAt: new Date(),
      paymentMethod: method,
      paynowStatus: "paid",
    },
  });

  const losers = await prisma.booking.findMany({
    where: {
      vehicleId: booking.vehicleId,
      status: "pending",
      id: { not: booking.id },
      ...overlapWhere(booking.pickupDate, booking.dropoffDate),
    },
  });

  await Promise.all(
    losers.map((lost) =>
      prisma.booking.update({
        where: { id: lost.id },
        data: {
          status: "cancelled",
          notes: [lost.notes, "Cancelled automatically: another customer paid first and locked these dates."]
            .filter(Boolean)
            .join("\n"),
        },
      }),
    ),
  );

  return updated;
}

export async function handoverBooking(bookingId: string) {
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new Error("Booking not found.");
  if (booking.status !== "paid") throw new Error("Only a paid booking can be handed over.");

  const [updated] = await prisma.$transaction([
    prisma.booking.update({
      where: { id: booking.id },
      data: { status: "on_hire", handedOverAt: new Date() },
    }),
    prisma.vehicle.update({
      where: { id: booking.vehicleId },
      data: { available: false },
    }),
  ]);

  return updated;
}

export async function returnBooking(bookingId: string) {
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new Error("Booking not found.");
  if (booking.status !== "on_hire") throw new Error("This vehicle is not currently on hire.");

  const [updated] = await prisma.$transaction([
    prisma.booking.update({
      where: { id: booking.id },
      data: { status: "completed", returnedAt: new Date() },
    }),
    prisma.vehicle.update({
      where: { id: booking.vehicleId },
      data: { available: true },
    }),
  ]);

  return updated;
}

export async function cancelBooking(bookingId: string) {
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new Error("Booking not found.");
  if (booking.status === "completed") throw new Error("Completed hires cannot be cancelled.");
  if (booking.status === "cancelled") return booking;

  const updated = await prisma.booking.update({
    where: { id: booking.id },
    data: { status: "cancelled" },
  });

  if (booking.status === "on_hire") {
    await prisma.vehicle.update({
      where: { id: booking.vehicleId },
      data: { available: true },
    });
  }

  return updated;
}
