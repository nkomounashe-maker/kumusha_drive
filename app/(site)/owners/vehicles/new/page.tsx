import Link from "next/link";
import { redirect } from "next/navigation";
import { OwnerApplicationForm } from "@/components/OwnerApplicationForm";
import { PageHero } from "@/components/PageHero";
import { getOwnerSession } from "@/lib/owner-auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function OwnerNewVehiclePage() {
  const ownerId = await getOwnerSession();
  if (!ownerId) redirect("/owners/login?next=/owners/vehicles/new");
  const owner = await prisma.owner.findUnique({ where: { id: ownerId } });
  if (!owner) redirect("/owners/login?next=/owners/vehicles/new");

  return (
    <>
      <PageHero
        title="REGISTER A VEHICLE"
        subtitle="Submit details for agent review. Only approved cars become available for renters to book."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Link href="/owners" className="text-sm font-semibold text-navy underline">
          ← Back to dashboard
        </Link>
        <div className="mt-6">
          <OwnerApplicationForm defaultCity={owner.city} />
        </div>
      </div>
    </>
  );
}
