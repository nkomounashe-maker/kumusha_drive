import Link from "next/link";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminApplicationsPage() {
  const applications = await prisma.vehicleApplication.findMany({
    include: { owner: true, vehicle: true },
    orderBy: [{ status: "asc" }, { createdAt: "desc" }],
  });
  const pending = applications.filter((a) => a.status === "pending").length;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] font-bold tracking-[0.18em] text-gold-dark">OPERATIONS</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-navy">Owner registrations</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Partners submit cars for Kumusha review. Approve to list them for renters, or reject with a note the owner can
          see.
        </p>
        <p className="mt-3 text-sm font-semibold text-navy">{pending} awaiting review</p>
      </div>
      <div className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
        <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-navy text-white">
            <tr>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Owner</th>
              <th className="px-4 py-3">Rate</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"> </th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id} className="border-t border-black/5 align-top">
                <td className="px-4 py-3">
                  <p className="font-semibold text-navy">{app.name}</p>
                  <p className="text-xs capitalize text-muted">
                    {app.category} · {app.plateNumber || "no plate"}
                    {app.city ? ` · ${app.city}` : ""}
                  </p>
                </td>
                <td className="px-4 py-3">
                  {app.owner.name}
                  <div className="text-xs text-muted">{app.owner.email}</div>
                  <div className="text-xs text-muted">{app.owner.phone}</div>
                </td>
                <td className="px-4 py-3">{formatUsd(app.dailyRateUsd)}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      app.status === "pending"
                        ? "bg-gold/20 text-navy"
                        : app.status === "approved"
                          ? "bg-navy text-white"
                          : "bg-fog text-muted"
                    }`}
                  >
                    {app.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1.5">
                    <Link
                      href={`/admin/applications/${app.id}`}
                      title={app.status === "pending" ? "Review" : "View"}
                      aria-label={app.status === "pending" ? "Review application" : "View application"}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-navy/15 text-navy hover:bg-navy hover:text-white"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M5 19h4l10-10-4-4L5 15v4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                        <path d="m13 7 4 4" stroke="currentColor" strokeWidth="1.7" />
                      </svg>
                    </Link>
                    {app.vehicle ? (
                      <Link
                        href={`/admin/vehicles/${app.vehicle.id}`}
                        title="Fleet"
                        aria-label="Edit fleet vehicle"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-navy/15 text-navy hover:bg-fog"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                          <path
                            d="M5 15.5V12l1.8-4.2A2 2 0 0 1 8.6 6.5h6.8a2 2 0 0 1 1.8 1.3L19 12v3.5"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinejoin="round"
                          />
                          <circle cx="8" cy="16" r="1.5" stroke="currentColor" strokeWidth="1.7" />
                          <circle cx="16" cy="16" r="1.5" stroke="currentColor" strokeWidth="1.7" />
                        </svg>
                      </Link>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
            {applications.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  No owner submissions yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
