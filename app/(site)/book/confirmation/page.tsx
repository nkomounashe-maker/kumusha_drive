import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PayBooking } from "@/components/PayBooking";
import { PageHero } from "@/components/PageHero";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  if (!ref) notFound();
  const booking = await prisma.booking.findUnique({
    where: { reference: ref },
    include: { vehicle: true },
  });
  if (!booking) notFound();

  const guaranteed = booking.status === "paid" || booking.status === "on_hire" || booking.status === "completed";

  return (
    <>
      <PageHero
        title={guaranteed ? "HIRE CONFIRMED" : "RESERVATION RECEIVED"}
        subtitle={
          guaranteed
            ? "Payment received. The car is yours for these dates."
            : "Pay now to guarantee the car. An unpaid hold can be taken by the first person who pays."
        }
      />
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="overflow-hidden rounded-sm border border-black/10 bg-white shadow-sm">
          {booking.vehicle.image ? (
            <div className="relative h-56 bg-[#eef1f4]">
              <div className="absolute inset-6">
                <Image
                  src={booking.vehicle.image}
                  alt={booking.vehicle.name}
                  fill
                  className="object-contain"
                  sizes="(min-width: 768px) 42rem, 100vw"
                />
              </div>
            </div>
          ) : null}
          <div className="p-8">
            <p className="text-xs font-bold tracking-[0.16em] text-gold-dark">REFERENCE</p>
            <p className="mt-1 text-3xl font-extrabold text-navy">{booking.reference}</p>
            <dl className="mt-8 space-y-3 text-sm">
              <Row label="Vehicle" value={booking.vehicle.name} />
              <Row label="Rental type" value={booking.rentalType} />
              <Row
                label="Pick-up"
                value={`${booking.pickupLocation} · ${booking.pickupDate.toISOString().slice(0, 10)} · ${booking.pickupTime}`}
              />
              <Row
                label="Drop-off"
                value={`${booking.dropoffLocation} · ${booking.dropoffDate.toISOString().slice(0, 10)}`}
              />
              <Row label="Name" value={booking.customerName} />
              <Row label="Total due" value={formatUsd(booking.totalUsd)} />
              <Row label="Status" value={booking.status.replace("_", " ")} />
            </dl>
            <PayBooking
              reference={booking.reference}
              phone={booking.phone}
              totalUsd={booking.totalUsd}
              status={booking.status}
            />
            <Link
              href="/vehicles"
              className="mt-8 inline-block rounded-sm bg-navy px-6 py-3 text-xs font-bold tracking-[0.14em] text-white"
            >
              BACK TO VEHICLES
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 border-b border-black/5 pb-2">
      <dt className="text-muted">{label}</dt>
      <dd className="font-semibold capitalize text-navy">{value}</dd>
    </div>
  );
}
