import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getOwnerSession } from "@/lib/owner-auth";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function OwnerVehicleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const ownerId = await getOwnerSession();
  if (!ownerId) redirect("/owners/login");
  const { id } = await params;

  const vehicle = await prisma.vehicle.findFirst({
    where: { id, ownerId },
    include: {
      bookings: { orderBy: { createdAt: "desc" }, take: 20 },
      application: true,
    },
  });
  if (!vehicle) notFound();

  return (
    <>
      <PageHero title={vehicle.name.toUpperCase()} subtitle="Your partner listing and hire activity." />
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6">
        <Link href="/owners" className="text-sm font-semibold text-navy underline">
          ← Back to dashboard
        </Link>
        <div className="grid gap-6 md:grid-cols-[240px_1fr]">
          <img src={vehicle.image} alt="" className="h-48 w-full rounded-sm border border-black/10 object-cover" />
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-semibold text-navy">Status:</span>{" "}
              {vehicle.available ? "Listed as available" : "Not listed / currently on hire"}
            </p>
            <p>
              <span className="font-semibold text-navy">Rate:</span> {formatUsd(vehicle.dailyRateUsd)} / day
            </p>
            <p>
              <span className="font-semibold text-navy">Plate:</span> {vehicle.plateNumber || "—"}
            </p>
            <p>
              <span className="font-semibold text-navy">Spec:</span> {vehicle.transmission} · {vehicle.fuel} ·{" "}
              {vehicle.seats} seats
              {vehicle.colour ? ` · ${vehicle.colour}` : ""}
              {vehicle.year ? ` · ${vehicle.year}` : ""}
            </p>
            <p className="text-muted">{vehicle.description}</p>
            <Link href={`/vehicles/${vehicle.slug}`} className="inline-block font-semibold text-navy underline">
              View public listing
            </Link>
          </div>
        </div>

        <section>
          <h2 className="text-lg font-extrabold text-navy">Bookings</h2>
          <div className="mt-4 overflow-x-auto rounded-sm border border-black/10 bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Dates</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {vehicle.bookings.map((b) => (
                  <tr key={b.id} className="border-t border-black/5">
                    <td className="px-4 py-3 font-semibold text-navy">{b.reference}</td>
                    <td className="px-4 py-3 text-xs">
                      {b.pickupDate.toISOString().slice(0, 10)} → {b.dropoffDate.toISOString().slice(0, 10)}
                    </td>
                    <td className="px-4 py-3">{formatUsd(b.totalUsd)}</td>
                    <td className="px-4 py-3 capitalize">{b.status.replace("_", " ")}</td>
                  </tr>
                ))}
                {vehicle.bookings.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-muted">
                      No bookings yet on this vehicle.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
