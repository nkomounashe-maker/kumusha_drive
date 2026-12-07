import Link from "next/link";
import { VehicleEditor } from "@/components/admin/VehicleEditor";
import { prisma } from "@/lib/prisma";

export default async function AdminVehiclesPage() {
  const vehicles = await prisma.vehicle.findMany({
    include: { owner: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] font-bold tracking-[0.18em] text-gold-dark">FLEET</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-navy">Vehicles</h1>
        <p className="mt-2 text-sm text-muted">
          Everything that appears on the fleet pages and homepage. Featured cars show in the hero and homepage grid.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 font-bold text-navy">Add vehicle</h2>
          <VehicleEditor />
        </div>
        <div className="overflow-x-auto rounded-sm border border-black/10 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">US$/day</th>
                <th className="px-4 py-3"> </th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.id} className="border-t border-black/5">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-navy">{v.name}</p>
                    <p className="text-xs capitalize text-muted">
                      {v.category} · {v.available ? "listed" : "hidden"}
                      {v.featured ? " · homepage" : ""}
                      {v.owner ? ` · owner: ${v.owner.name}` : " · company fleet"}
                    </p>
                  </td>
                  <td className="px-4 py-3">{v.dailyRateUsd}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <Link
                        href={`/vehicles/${v.slug}`}
                        title="View"
                        aria-label={`View ${v.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-navy/15 text-navy hover:bg-fog"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path d="M3.5 12s3.5-6 8.5-6 8.5 6 8.5 6-3.5 6-8.5 6-8.5-6-8.5-6Z" stroke="currentColor" strokeWidth="1.7" />
                          <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.7" />
                        </svg>
                      </Link>
                      <Link
                        href={`/admin/vehicles/${v.id}`}
                        title="Edit"
                        aria-label={`Edit ${v.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-navy/15 text-navy hover:bg-navy hover:text-white"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path d="M5 19h4l10-10-4-4L5 15v4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                          <path d="m13 7 4 4" stroke="currentColor" strokeWidth="1.7" />
                        </svg>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
