import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";
import { BookingActions } from "@/components/admin/BookingActions";

export default async function AdminBookingsPage() {
  const [bookings, pending, paid, onHire, vehicles] = await Promise.all([
    prisma.booking.findMany({ include: { vehicle: true }, orderBy: { createdAt: "desc" } }),
    prisma.booking.count({ where: { status: "pending" } }),
    prisma.booking.count({ where: { status: "paid" } }),
    prisma.booking.count({ where: { status: "on_hire" } }),
    prisma.vehicle.count({ where: { available: true } }),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy">Bookings</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Unpaid holds are not guaranteed. After payment, hand over the keys to take the car off the site, then mark it
        returned so it lists as available again.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Unpaid holds" value={String(pending)} />
        <Stat label="Paid / awaiting keys" value={String(paid)} />
        <Stat label="On hire" value={String(onHire)} />
        <Stat label="Listed as available" value={String(vehicles)} />
      </div>
      <div className="mt-8 overflow-x-auto rounded-sm border border-black/10 bg-white">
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
              <tr key={b.id} className="border-t border-black/5 align-top">
                <td className="px-4 py-3 font-semibold text-navy">{b.reference}</td>
                <td className="px-4 py-3">
                  {b.customerName}
                  <div className="text-xs text-muted">{b.phone}</div>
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
                <td colSpan={7} className="px-4 py-8 text-center text-muted">
                  No bookings yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-sm bg-white p-4 shadow-sm">
      <p className="text-xs font-bold tracking-widest text-muted">{label.toUpperCase()}</p>
      <p className="mt-1 text-2xl font-extrabold text-navy">{value}</p>
    </div>
  );
}
