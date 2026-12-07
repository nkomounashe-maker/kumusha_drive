import Link from "next/link";
import { BookingWidget } from "@/components/BookingWidget";
import { PageHero } from "@/components/PageHero";
import { VehicleCard } from "@/components/VehicleCard";
import { CATEGORY_LABELS } from "@/lib/constants";
import { prisma } from "@/lib/prisma";
import { getPage } from "@/lib/site";

type Search = {
  type?: string;
  location?: string;
  pickup?: string;
  time?: string;
  dropoff?: string;
  category?: string;
};

export default async function VehiclesPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const category = params.category;
  const search = new URLSearchParams(
    Object.entries({
      type: params.type,
      location: params.location,
      pickup: params.pickup,
      time: params.time,
      dropoff: params.dropoff,
    }).filter(([, v]) => Boolean(v)) as [string, string][],
  ).toString();

  const [page, locations, vehicles] = await Promise.all([
    getPage("vehicles"),
    prisma.location.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }),
    prisma.vehicle.findMany({
      where: {
        available: true,
        ...(category ? { category } : {}),
      },
      orderBy: [{ sortOrder: "asc" }, { dailyRateUsd: "asc" }],
    }),
  ]);

  return (
    <>
      <PageHero title={page?.title || "OUR VEHICLES"} subtitle={page?.subtitle} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <BookingWidget
          locations={locations}
          defaults={{
            rentalType: params.type,
            location: params.location,
            pickupDate: params.pickup,
            pickupTime: params.time,
            dropoffDate: params.dropoff,
          }}
        />

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href={`/vehicles${search ? `?${search}` : ""}`}
            className={`rounded-sm px-3 py-1.5 text-xs font-bold tracking-widest ${
              !category ? "bg-navy text-white" : "border border-navy/20 text-navy"
            }`}
          >
            ALL
          </Link>
          {Object.entries(CATEGORY_LABELS).map(([id, label]) => {
            const next = new URLSearchParams(search);
            next.set("category", id);
            return (
              <Link
                key={id}
                href={`/vehicles?${next.toString()}`}
                className={`rounded-sm px-3 py-1.5 text-xs font-bold tracking-widest ${
                  category === id ? "bg-navy text-white" : "border border-navy/20 text-navy"
                }`}
              >
                {label.toUpperCase()}
              </Link>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} search={search} />
          ))}
        </div>
        {vehicles.length === 0 ? (
          <p className="mt-10 text-center text-muted">No vehicles found in this category. Try another filter.</p>
        ) : null}
      </div>
    </>
  );
}
