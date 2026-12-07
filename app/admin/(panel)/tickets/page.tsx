import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminTicketsPage() {
  const tickets = await prisma.ticket.findMany({
    include: { customer: true, booking: true, messages: { orderBy: { createdAt: "desc" }, take: 1 } },
    orderBy: { updatedAt: "desc" },
  });
  const open = tickets.filter((t) => t.status === "open").length;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] font-bold tracking-[0.18em] text-gold-dark">OPERATIONS</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-navy">Support</h1>
        <p className="mt-2 text-sm text-muted">{open} open ticket{open === 1 ? "" : "s"} from renters.</p>
      </div>
      <div className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
        <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-navy text-white">
            <tr>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Booking</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t.id} className="border-t border-black/5">
                <td className="px-4 py-3">
                  <Link href={`/admin/tickets/${t.id}`} className="font-semibold text-navy underline">
                    {t.subject}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  {t.customer.name}
                  <div className="text-xs text-muted">{t.customer.email}</div>
                </td>
                <td className="px-4 py-3">{t.booking?.reference || "—"}</td>
                <td className="px-4 py-3 capitalize">{t.status}</td>
              </tr>
            ))}
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted">
                  No tickets yet.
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
