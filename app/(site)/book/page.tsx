import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";
import { prisma } from "@/lib/prisma";

type Search = {
  vehicle?: string;
  type?: string;
  location?: string;
  pickup?: string;
  time?: string;
  dropoff?: string;
};

export default async function BookPage({ searchParams }: { searchParams: Promise<Search> }) {
  const defaults = await searchParams;
  const [vehicles, locations] = await Promise.all([
    prisma.vehicle.findMany({ where: { available: true }, orderBy: { name: "asc" } }),
    prisma.location.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <>
      <PageHero
        title="BOOK A VEHICLE"
        subtitle="Reserve in under two minutes, then pay by EcoCash or card to lock the car. First to pay is guaranteed."
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <BookingForm vehicles={vehicles} locations={locations} defaults={defaults} />
      </div>
    </>
  );
}
