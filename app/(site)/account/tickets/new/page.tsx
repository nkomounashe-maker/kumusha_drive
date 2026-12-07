import { redirect } from "next/navigation";
import { TicketForm } from "@/components/TicketForm";
import { PageHero } from "@/components/PageHero";
import { getCustomerSession } from "@/lib/customer-auth";
import { prisma } from "@/lib/prisma";

export default async function NewTicketPage({
  searchParams,
}: {
  searchParams: Promise<{ booking?: string }>;
}) {
  const customerId = await getCustomerSession();
  if (!customerId) redirect("/account/login?next=/account/tickets/new");
  const { booking } = await searchParams;
  const bookings = await prisma.booking.findMany({
    where: { customerId },
    include: { vehicle: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <PageHero title="REPORT A PROBLEM" subtitle="Tell us the booking and what went wrong. Staff will reply on this thread." />
      <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <TicketForm
          defaultBookingId={booking}
          bookings={bookings.map((b) => ({ id: b.id, reference: b.reference, name: b.vehicle.name }))}
        />
      </div>
    </>
  );
}
