import Link from "next/link";
import { redirect } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { WithdrawApplication } from "@/components/WithdrawApplication";
import { getOwnerSession } from "@/lib/owner-auth";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function statusLabel(status: string) {
  return status.replace("_", " ");
}

export default async function OwnerDashboardPage() {
  const ownerId = await getOwnerSession();
  if (!ownerId) redirect("/owners/login?next=/owners");

  const owner = await prisma.owner.findUnique({
    where: { id: ownerId },
    include: {
      applications: { orderBy: { createdAt: "desc" } },
      vehicles: {
        include: {
          bookings: {
            where: { status: { in: ["pending", "paid", "on_hire"] } },
            orderBy: { pickupDate: "asc" },
            take: 5,
          },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  if (!owner) redirect("/owners/login?next=/owners");

  const pendingCount = owner.applications.filter((a) => a.status === "pending").length;

  return (
    <>
      <PageHero
        title="OWNER DASHBOARD"
        subtitle={`Welcome, ${owner.name}. Submit cars for review, track approvals, and follow hires on your listed vehicles.`}
      />
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
        <section className="rounded-sm border border-navy/10 bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-navy">My profile</h2>
              <dl className="mt-3 space-y-1 text-sm">
                <div>
                  <dt className="inline text-muted">Name: </dt>
                  <dd className="inline font-semibold text-navy">{owner.name}</dd>
                </div>
                <div>
                  <dt className="inline text-muted">Email: </dt>
                  <dd className="inline font-semibold text-navy">{owner.email}</dd>
                </div>
                {owner.phone ? (
                  <div>
                    <dt className="inline text-muted">Phone: </dt>
                    <dd className="inline font-semibold text-navy">{owner.phone}</dd>
                  </div>
                ) : null}
                {owner.city ? (
                  <div>
                    <dt className="inline text-muted">City: </dt>
                    <dd className="inline font-semibold text-navy">{owner.city}</dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-3 text-sm text-muted">
                {pendingCount} pending review{pendingCount === 1 ? "" : "s"} · {owner.vehicles.length} listed
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/owners/vehicles/new"
                className="rounded-sm bg-navy px-4 py-2 text-xs font-bold tracking-widest text-white"
              >
                SUBMIT A VEHICLE
              </Link>
              <form action="/api/owners/auth/logout" method="post">
                <button
                  type="submit"
                  className="rounded-sm border border-navy/20 px-4 py-2 text-xs font-bold tracking-widest text-navy"
                >
                  LOG OUT
                </button>
              </form>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-navy">Registration queue</h2>
          <p className="mt-1 text-sm text-muted">
            Agents inspect each car before it appears on the public fleet for renters.
          </p>
          <div className="mt-4 overflow-x-auto rounded-sm border border-black/10 bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">Plate</th>
                  <th className="px-4 py-3">Rate</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Notes</th>
                  <th className="px-4 py-3"> </th>
                </tr>
              </thead>
              <tbody>
                {owner.applications.map((app) => (
                  <tr key={app.id} className="border-t border-black/5 align-top">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-navy">{app.name}</p>
                      <p className="text-xs capitalize text-muted">
                        {app.category}
                        {app.city ? ` · ${app.city}` : ""}
                      </p>
                    </td>
                    <td className="px-4 py-3">{app.plateNumber || "—"}</td>
                    <td className="px-4 py-3">{formatUsd(app.dailyRateUsd)}</td>
                    <td className="px-4 py-3 capitalize">{statusLabel(app.status)}</td>
                    <td className="px-4 py-3 text-xs text-muted">{app.reviewNotes || "—"}</td>
                    <td className="px-4 py-3">
                      {app.status === "pending" ? <WithdrawApplication id={app.id} /> : null}
                      {app.status === "approved" && app.vehicleId ? (
                        <Link href={`/owners/vehicles/${app.vehicleId}`} className="text-xs font-semibold text-navy underline">
                          View listing
                        </Link>
                      ) : null}
                    </td>
                  </tr>
                ))}
                {owner.applications.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-muted">
                      No submissions yet.{" "}
                      <Link href="/owners/vehicles/new" className="font-semibold text-navy underline">
                        Register your first car
                      </Link>
                      .
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-navy">Listed vehicles & upcoming hires</h2>
          <ul className="mt-4 divide-y divide-black/5 rounded-sm border border-black/10 bg-white">
            {owner.vehicles.map((v) => (
              <li key={v.id} className="px-4 py-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <Link href={`/owners/vehicles/${v.id}`} className="font-semibold text-navy hover:underline">
                      {v.name}
                    </Link>
                    <p className="text-xs text-muted">
                      {v.available ? "Listed as available" : "Off the site / on hire"} · {formatUsd(v.dailyRateUsd)}/day
                    </p>
                  </div>
                  <Link href={`/vehicles/${v.slug}`} className="text-xs font-semibold text-navy underline">
                    Public page
                  </Link>
                </div>
                {v.bookings.length > 0 ? (
                  <ul className="mt-3 space-y-1 text-xs text-muted">
                    {v.bookings.map((b) => (
                      <li key={b.id}>
                        {b.reference}: {b.pickupDate.toISOString().slice(0, 10)} → {b.dropoffDate.toISOString().slice(0, 10)}{" "}
                        · <span className="capitalize">{statusLabel(b.status)}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-muted">No active or upcoming bookings.</p>
                )}
              </li>
            ))}
            {owner.vehicles.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-muted">
                Approved cars will appear here once an agent lists them.
              </li>
            ) : null}
          </ul>
        </section>
      </div>
    </>
  );
}
