import { PageHero } from "@/components/PageHero";
import { prisma } from "@/lib/prisma";

const COPY: Record<string, string> = {
  "Harare CBD": "Collect in central Harare for business, shopping, and city stays. Same-day turnaround is often possible.",
  "RG Mugabe International Airport":
    "Free meet-and-greet outside arrivals. Share your flight number — if you are delayed, we hold the car until you land.",
  "Joshua Mqabuko Nkomo International Airport":
    "Free delivery to Bulawayo’s international airport. Ideal if you are heading into the city, Matopos, or the road west.",
  Bulawayo: "City collection for Matabeleland travel, corporate stays, and family visits.",
  "Victoria Falls": "Pick up near the Falls for Botswana, Zambia, and Hwange connections.",
  Mutare: "Eastern Highlands access for Mutare, Nyanga, and Chimanimani highway routes.",
};

export default async function LocationsPage() {
  const locations = await prisma.location.findMany({ orderBy: { name: "asc" } });

  return (
    <>
      <PageHero
        title="LOCATIONS"
        subtitle="Free airport delivery at RG Mugabe and Joshua Mqabuko Nkomo International. City pick-up across Zimbabwe."
      />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
        {locations.map((loc) => (
          <article key={loc.id} className="rounded-sm border border-black/8 bg-white p-6">
            <p className="text-xs font-bold tracking-widest text-gold-dark">{loc.city.toUpperCase()}</p>
            <h2 className="mt-1 text-xl font-bold text-navy">{loc.name}</h2>
            <p className="mt-3 text-sm text-muted">{COPY[loc.name] ?? `Pick-up available in ${loc.city}.`}</p>
          </article>
        ))}
      </div>
    </>
  );
}
