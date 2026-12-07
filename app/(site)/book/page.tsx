import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";
import { prisma } from "@/lib/prisma";
import { getPage } from "@/lib/site";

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
  const [page, vehicles, locations] = await Promise.all([
    getPage("book"),
    prisma.vehicle.findMany({ where: { available: true }, orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }),
    prisma.location.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }),
  ]);

  return (
    <>
      <PageHero
        title={page?.title || "BOOK A VEHICLE"}
        subtitle={
          page?.subtitle ||
          "Reserve in under two minutes. Log in with the same email, then pay by EcoCash or card to lock the car."
        }
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <BookingForm
          vehicles={vehicles.map((v) => ({
            id: v.id,
            name: v.name,
            slug: v.slug,
            dailyRateUsd: v.dailyRateUsd,
            image: v.image,
          }))}
          locations={locations.map((l) => ({ id: l.id, name: l.name }))}
          defaults={defaults}
        />
      </div>
    </>
  );
}
