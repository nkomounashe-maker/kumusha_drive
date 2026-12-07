import Link from "next/link";
import { notFound } from "next/navigation";
import { TicketReplyForm } from "@/components/TicketReplyForm";
import { prisma } from "@/lib/prisma";

export default async function AdminTicketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ticket = await prisma.ticket.findUnique({
    where: { id },
    include: {
      customer: true,
      booking: { include: { vehicle: true } },
      messages: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!ticket) notFound();

  return (
    <div>
      <Link href="/admin/tickets" className="text-sm font-semibold text-navy underline">
        All tickets
      </Link>
      <h1 className="mt-4 text-2xl font-extrabold text-navy">{ticket.subject}</h1>
      <p className="mt-2 text-sm text-muted">
        {ticket.customer.name} · {ticket.customer.email} · {ticket.customer.phone || "no phone"}
        {ticket.booking ? ` · ${ticket.booking.reference} · ${ticket.booking.vehicle.name}` : ""}
      </p>
      <ol className="mt-8 max-w-2xl space-y-4">
        {ticket.messages.map((m) => (
          <li key={m.id} className={`rounded-sm p-4 text-sm ${m.fromStaff ? "bg-navy text-white" : "bg-white shadow-sm"}`}>
            <p className="text-xs font-bold tracking-widest opacity-70">{m.fromStaff ? "STAFF" : "CUSTOMER"}</p>
            <p className="mt-2 whitespace-pre-wrap">{m.body}</p>
          </li>
        ))}
      </ol>
      <div className="max-w-2xl">
        <TicketReplyForm ticketId={ticket.id} staff closed={ticket.status === "closed"} />
      </div>
    </div>
  );
}
