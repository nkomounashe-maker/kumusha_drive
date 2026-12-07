import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { TicketReplyForm } from "@/components/TicketReplyForm";
import { PageHero } from "@/components/PageHero";
import { getCustomerSession } from "@/lib/customer-auth";
import { prisma } from "@/lib/prisma";

export default async function CustomerTicketPage({ params }: { params: Promise<{ id: string }> }) {
  const customerId = await getCustomerSession();
  if (!customerId) redirect("/account/login?next=/account");
  const { id } = await params;
  const ticket = await prisma.ticket.findFirst({
    where: { id, customerId },
    include: { messages: { orderBy: { createdAt: "asc" } }, booking: true },
  });
  if (!ticket) notFound();

  return (
    <>
      <PageHero title={ticket.subject} subtitle={ticket.booking ? `Booking ${ticket.booking.reference}` : "General enquiry"} />
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <Link href="/account" className="text-sm font-semibold text-navy underline">
          Back to account
        </Link>
        <ol className="mt-6 space-y-4">
          {ticket.messages.map((m) => (
            <li key={m.id} className={`rounded-sm p-4 text-sm ${m.fromStaff ? "bg-navy text-white" : "bg-fog text-navy"}`}>
              <p className="text-xs font-bold tracking-widest opacity-70">{m.fromStaff ? "KUMUSHA STAFF" : "YOU"}</p>
              <p className="mt-2 whitespace-pre-wrap">{m.body}</p>
            </li>
          ))}
        </ol>
        <TicketReplyForm ticketId={ticket.id} closed={ticket.status === "closed"} />
      </div>
    </>
  );
}
