import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PayBooking } from "@/components/PayBooking";
import { PageHero } from "@/components/PageHero";
import { getCustomerSession } from "@/lib/customer-auth";
import { emailsMatch } from "@/lib/customers";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  if (!ref) notFound();
  const booking = await prisma.booking.findUnique({
    where: { reference: ref },
    include: { vehicle: true },
  });
  if (!booking) notFound();

  const customerId = await getCustomerSession();
  const customer = customerId
    ? await prisma.customer.findUnique({ where: { id: customerId } })
    : null;
  const emailMatches = Boolean(customer && emailsMatch(customer.email, booking.email));
  const nextPath = `/book/confirmation?ref=${encodeURIComponent(booking.reference)}`;
  const guaranteed = booking.status === "paid" || booking.status === "on_hire" || booking.status === "completed";

  return (
    <>
      <PageHero
        title={guaranteed ? "HIRE CONFIRMED" : "RESERVATION RECEIVED"}
        subtitle={
          guaranteed
            ? "Payment received. The car is yours for these dates."
            : "Log in with this booking email, then pay to guarantee the car. An unpaid hold can be taken by the first person who pays."
        }
      />
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="overflow-hidden rounded-sm border border-black/10 bg-white shadow-sm">
          {booking.vehicle.image ? (
            <div className="relative h-56 bg-[#eef1f4]">
              <div className="absolute inset-6">
                <Image
                  src={booking.vehicle.image}
                  alt={booking.vehicle.name}
                  fill
                  className="object-contain"
                  sizes="(min-width: 768px) 42rem, 100vw"
                />
              </div>
            </div>
          ) : null}
          <div className="p-8">
            <p className="text-xs font-bold tracking-[0.16em] text-gold-dark">REFERENCE</p>
            <p className="mt-1 text-3xl font-extrabold text-navy">{booking.reference}</p>
            <dl className="mt-8 space-y-3 text-sm">
              <Row label="Vehicle" value={booking.vehicle.name} />
              <Row label="Rental type" value={booking.rentalType} />
              <Row
                label="Pick-up"
                value={`${booking.pickupLocation} · ${booking.pickupDate.toISOString().slice(0, 10)} · ${booking.pickupTime}`}
              />
              <Row
                label="Drop-off"
                value={`${booking.dropoffLocation} · ${booking.dropoffDate.toISOString().slice(0, 10)}`}
              />
              <Row label="Name" value={booking.customerName} />
              <Row label="Email" value={booking.email} plain />
              <Row label="Total due" value={formatUsd(booking.totalUsd)} />
              <Row label="Status" value={booking.status.replace("_", " ")} />
            </dl>
            {guaranteed ? (
              <>
                <PayBooking
                  reference={booking.reference}
                  phone={booking.phone}
                  totalUsd={booking.totalUsd}
                  status={booking.status}
                />
                <p className="mt-4 text-sm text-muted">
                  Problem with this hire?{" "}
                  <Link className="font-semibold text-navy underline" href="/account/tickets/new">
                    Open a support ticket
                  </Link>{" "}
                  from your account.
                </p>
              </>
            ) : !customer ? (
              <div className="mt-6 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-navy">
                <p className="font-bold">Account required to pay</p>
                <p className="mt-1">
                  We only take payment from a logged-in account that uses this booking email. That is how we verify the
                  payer, track disputes, and follow up if something goes wrong.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href={`/account/login?next=${encodeURIComponent(nextPath)}&email=${encodeURIComponent(booking.email)}`}
                    className="rounded-sm bg-navy px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-white"
                  >
                    LOG IN TO PAY
                  </Link>
                  <Link
                    href={`/account/register?next=${encodeURIComponent(nextPath)}&email=${encodeURIComponent(booking.email)}`}
                    className="rounded-sm border border-navy px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-navy"
                  >
                    CREATE ACCOUNT
                  </Link>
                </div>
              </div>
            ) : !emailMatches ? (
              <div className="mt-6 rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-900">
                <p className="font-bold">Wrong account for this booking</p>
                <p className="mt-1">
                  You are signed in as {customer.email}. Pay from the account registered with{" "}
                  <strong>{booking.email}</strong>.
                </p>
                <form action="/api/auth/logout" method="post" className="mt-4">
                  <input
                    type="hidden"
                    name="next"
                    value={`/account/login?next=${encodeURIComponent(nextPath)}&email=${encodeURIComponent(booking.email)}`}
                  />
                  <button
                    type="submit"
                    className="rounded-sm bg-navy px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-white"
                  >
                    LOG OUT AND SWITCH
                  </button>
                </form>
              </div>
            ) : (
              <PayBooking
                reference={booking.reference}
                phone={booking.phone}
                totalUsd={booking.totalUsd}
                status={booking.status}
              />
            )}
            <Link
              href="/vehicles"
              className="mt-8 inline-block rounded-sm bg-navy px-6 py-3 text-xs font-bold tracking-[0.14em] text-white"
            >
              BACK TO VEHICLES
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function Row({ label, value, plain }: { label: string; value: string; plain?: boolean }) {
  return (
    <div className="flex justify-between gap-6 border-b border-black/5 pb-2">
      <dt className="text-muted">{label}</dt>
      <dd className={`font-semibold text-navy ${plain ? "normal-case" : "capitalize"}`}>{value}</dd>
    </div>
  );
}
