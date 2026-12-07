import { PageHero } from "@/components/PageHero";
import { prisma } from "@/lib/prisma";
import { getPage } from "@/lib/site";

export default async function LocationsPage() {
  const [page, locations] = await Promise.all([
    getPage("locations"),
    prisma.location.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }),
  ]);

  return (
    <>
      <PageHero title={page?.title || "LOCATIONS"} subtitle={page?.subtitle} />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
        {locations.map((loc) => (
          <article key={loc.id} className="rounded-sm border border-black/8 bg-white p-6">
            <p className="text-xs font-bold tracking-widest text-gold-dark">{loc.city.toUpperCase()}</p>
            <h2 className="mt-1 text-xl font-bold text-navy">{loc.name}</h2>
            <p className="mt-3 text-sm text-muted">{loc.description || `Pick-up available in ${loc.city}.`}</p>
          </article>
        ))}
      </div>
    </>
  );
}
