import Link from "next/link";
import { redirect } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getCustomerSession } from "@/lib/customer-auth";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const customerId = await getCustomerSession();
  if (!customerId) redirect("/account/login?next=/account");
  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
    include: {
      bookings: { include: { vehicle: true }, orderBy: { createdAt: "desc" } },
      tickets: { orderBy: { createdAt: "desc" }, take: 10 },
    },
  });
  if (!customer) redirect("/account/login?next=/account");

  return (
    <>
      <PageHero title="YOUR ACCOUNT" subtitle={`Signed in as ${customer.email}. Bookings, payments, and support live here.`} />
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6">
        <section className="rounded-sm border border-navy/10 bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-navy">My profile</h2>
              <dl className="mt-3 space-y-1 text-sm">
                <div>
                  <dt className="inline text-muted">Name: </dt>
                  <dd className="inline font-semibold text-navy">{customer.name}</dd>
                </div>
                <div>
                  <dt className="inline text-muted">Email: </dt>
                  <dd className="inline font-semibold text-navy">{customer.email}</dd>
                </div>
                {customer.phone ? (
                  <div>
                    <dt className="inline text-muted">Phone: </dt>
                    <dd className="inline font-semibold text-navy">{customer.phone}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
            <form action="/api/auth/logout" method="post">
              <button type="submit" className="rounded-sm border border-navy/20 px-4 py-2 text-xs font-bold tracking-widest text-navy">
                LOG OUT
              </button>
            </form>
          </div>
        </section>
        <section>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-lg font-extrabold text-navy">Bookings</h2>
            <Link href="/account/tickets/new" className="text-sm font-semibold text-navy underline">
              Report a problem
            </Link>
          </div>
          <div className="mt-4 overflow-x-auto rounded-sm border border-black/10 bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3">Ref</th>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">Dates</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3"> </th>
                </tr>
              </thead>
              <tbody>
                {customer.bookings.map((b) => (
                  <tr key={b.id} className="border-t border-black/5">
                    <td className="px-4 py-3 font-semibold text-navy">{b.reference}</td>
                    <td className="px-4 py-3">{b.vehicle.name}</td>
                    <td className="px-4 py-3 text-xs">
                      {b.pickupDate.toISOString().slice(0, 10)} → {b.dropoffDate.toISOString().slice(0, 10)}
                    </td>
                    <td className="px-4 py-3">{formatUsd(b.totalUsd)}</td>
                    <td className="px-4 py-3 capitalize">{b.status.replace("_", " ")}</td>
                    <td className="px-4 py-3 text-xs">
                      <Link className="font-semibold text-navy underline" href={`/book/confirmation?ref=${b.reference}`}>
                        View
                      </Link>
                      {" · "}
                      <Link className="font-semibold text-navy underline" href={`/account/tickets/new?booking=${b.id}`}>
                        Help
                      </Link>
                    </td>
                  </tr>
                ))}
                {customer.bookings.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-muted">
                      No bookings on this account yet.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-extrabold text-navy">Support tickets</h2>
          <ul className="mt-4 divide-y divide-black/5 rounded-sm border border-black/10 bg-white">
            {customer.tickets.map((t) => (
              <li key={t.id} className="flex items-center justify-between px-4 py-3 text-sm">
                <Link href={`/account/tickets/${t.id}`} className="font-semibold text-navy hover:underline">
                  {t.subject}
                </Link>
                <span className="capitalize text-muted">{t.status}</span>
              </li>
            ))}
            {customer.tickets.length === 0 ? (
              <li className="px-4 py-8 text-center text-sm text-muted">No tickets yet.</li>
            ) : null}
          </ul>
        </section>
      </div>
    </>
  );
}
