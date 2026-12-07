import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { FuelIcon, GearIcon, SeatIcon } from "@/components/Icons";
import { CATEGORY_LABELS } from "@/lib/constants";
import { calculateTotal, daysBetween, formatUsd, rateMultiplier } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";

type Search = {
  type?: string;
  location?: string;
  pickup?: string;
  time?: string;
  dropoff?: string;
};

export default async function VehicleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Search>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const vehicle = await prisma.vehicle.findUnique({ where: { slug } });
  if (!vehicle) notFound();

  const pickup = query.pickup ? new Date(query.pickup) : new Date();
  const dropoff = query.dropoff
    ? new Date(query.dropoff)
    : new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
  const days = daysBetween(pickup, dropoff);
  const rentalType = query.type || "daily";
  const estimate = calculateTotal(vehicle.dailyRateUsd, days, rentalType);

  const bookParams = new URLSearchParams(
    Object.entries({
      vehicle: vehicle.slug,
      type: rentalType,
      location: query.location,
      pickup: query.pickup,
      time: query.time,
      dropoff: query.dropoff,
    }).filter(([, v]) => Boolean(v)) as [string, string][],
  );

  return (
    <>
      <PageHero title={vehicle.name.toUpperCase()} subtitle={CATEGORY_LABELS[vehicle.category]} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="relative h-56 overflow-hidden rounded-sm bg-[#eef1f4] sm:h-[360px] lg:h-[420px]">
          <div className="absolute inset-4 sm:inset-8">
            <Image src={vehicle.image} alt={vehicle.name} fill className="object-contain" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
        <div>
          <p className="text-sm leading-relaxed text-muted">{vehicle.description}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-navy">
            <span className="inline-flex items-center gap-2 rounded-sm bg-fog px-3 py-2">
              <GearIcon /> {vehicle.transmission}
            </span>
            <span className="inline-flex items-center gap-2 rounded-sm bg-fog px-3 py-2">
              <FuelIcon /> {vehicle.fuel}
            </span>
            <span className="inline-flex items-center gap-2 rounded-sm bg-fog px-3 py-2">
              <SeatIcon /> {vehicle.seats} seats
            </span>
          </div>
          <p className="mt-8 text-3xl font-extrabold text-navy">
            {formatUsd(vehicle.dailyRateUsd)} <span className="text-base font-medium text-muted">/ day</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            Estimated total for {days} {days === 1 ? "day" : "days"}
            {rentalType !== "daily" ? ` (${rentalType}, ${Math.round(rateMultiplier(rentalType) * 100)}% of daily)` : ""}:{" "}
            <strong className="text-navy">{formatUsd(estimate)}</strong>
          </p>
          <Link
            href={`/book?${bookParams.toString()}`}
            className="mt-8 inline-block rounded-sm bg-gold px-8 py-3 text-sm font-extrabold tracking-[0.12em] text-navy hover:bg-gold-light"
          >
            BOOK THIS VEHICLE
          </Link>
        </div>
      </div>
    </>
  );
}
