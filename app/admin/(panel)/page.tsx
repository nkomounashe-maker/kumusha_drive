import Link from "next/link";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";
import { BookingActions } from "@/components/admin/BookingActions";

export default async function AdminBookingsPage() {
  const [bookings, pending, paid, onHire, vehicles, ownerPending, openTickets] = await Promise.all([
    prisma.booking.findMany({ include: { vehicle: true, customer: true }, orderBy: { createdAt: "desc" } }),
    prisma.booking.count({ where: { status: "pending" } }),
    prisma.booking.count({ where: { status: "paid" } }),
    prisma.booking.count({ where: { status: "on_hire" } }),
    prisma.vehicle.count({ where: { available: true } }),
    prisma.vehicleApplication.count({ where: { status: "pending" } }),
    prisma.ticket.count({ where: { status: "open" } }),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold tracking-[0.18em] text-gold-dark">OPERATIONS</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-navy">Bookings</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            Unpaid holds are not guaranteed. After payment, hand over the keys to take the car off the site, then mark
            it returned so it lists again.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {paid > 0 ? (
            <span className="rounded-sm bg-navy px-3 py-1.5 text-xs font-bold text-white">{paid} ready for handover</span>
          ) : null}
          {openTickets > 0 ? (
            <Link href="/admin/tickets" className="rounded-sm border border-navy/15 bg-white px-3 py-1.5 text-xs font-bold text-navy">
              {openTickets} open tickets
            </Link>
          ) : null}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Stat label="Unpaid holds" value={String(pending)} hint="Not locked" />
        <Stat label="Paid / awaiting keys" value={String(paid)} hint="Action needed" accent />
        <Stat label="On hire" value={String(onHire)} hint="In the field" />
        <Stat label="Listed available" value={String(vehicles)} hint="On the site" />
        <Stat
          label="Owner apps"
          value={String(ownerPending)}
          hint={ownerPending ? "Review queue" : "Clear"}
          href={ownerPending ? "/admin/applications" : undefined}
        />
      </div>

      <div className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-navy/10 px-4 py-3">
          <h2 className="text-sm font-extrabold tracking-wide text-navy">All reservations</h2>
          <p className="text-xs text-muted">{bookings.length} total</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Ref</th>
                <th className="px-4 py-3 font-semibold">Customer</th>
                <th className="px-4 py-3 font-semibold">Vehicle</th>
                <th className="px-4 py-3 font-semibold">Dates</th>
                <th className="px-4 py-3 font-semibold">Total</th>
                <th className="px-4 py-3 font-semibold">Pay</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-t border-black/5 align-top hover:bg-fog/70">
                  <td className="px-4 py-3 font-semibold text-navy">{b.reference}</td>
                  <td className="px-4 py-3">
                    {b.customerName}
                    <div className="text-xs text-muted">{b.email}</div>
                    <div className="text-xs text-muted">{b.phone}</div>
                    <div className="text-xs text-muted">{b.customer ? "Account linked" : "No account"}</div>
                  </td>
                  <td className="px-4 py-3">{b.vehicle.name}</td>
                  <td className="px-4 py-3 text-xs">
                    {b.pickupDate.toISOString().slice(0, 10)} → {b.dropoffDate.toISOString().slice(0, 10)}
                  </td>
                  <td className="px-4 py-3">{formatUsd(b.totalUsd)}</td>
                  <td className="px-4 py-3 text-xs capitalize">{b.paymentMethod || "—"}</td>
                  <td className="px-4 py-3">
                    <BookingActions id={b.id} status={b.status} />
                  </td>
                </tr>
              ))}
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-muted">
                    No bookings yet. New reservations from the public site will land here.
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

function Stat({
  label,
  value,
  hint,
  accent,
  href,
}: {
  label: string;
  value: string;
  hint: string;
  accent?: boolean;
  href?: string;
}) {
  const inner = (
    <>
      <p className={`text-[10px] font-bold tracking-[0.14em] ${accent ? "text-gold" : "text-white/55"}`}>
        {label.toUpperCase()}
      </p>
      <p className="mt-2 text-3xl font-extrabold text-white">{value}</p>
      <p className={`mt-1 text-xs ${accent ? "text-gold-light" : "text-white/50"}`}>{hint}</p>
    </>
  );

  const className = `block rounded-sm border border-navy/10 bg-navy p-4 shadow-sm ${
    accent ? "ring-1 ring-gold/50" : ""
  }`;

  if (href) {
    return (
      <Link href={href} className={`${className} transition hover:ring-1 hover:ring-gold/40`}>
        {inner}
      </Link>
    );
  }
  return <div className={className}>{inner}</div>;
}
