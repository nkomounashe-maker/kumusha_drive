import Link from "next/link";
import { notFound } from "next/navigation";
import { VehicleEditor } from "@/components/admin/VehicleEditor";
import { prisma } from "@/lib/prisma";

export default async function EditVehiclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vehicle = await prisma.vehicle.findUnique({ where: { id } });
  if (!vehicle) notFound();

  return (
    <div>
      <Link href="/admin/vehicles" className="text-sm font-semibold text-navy underline">
        All vehicles
      </Link>
      <h1 className="mt-4 text-2xl font-extrabold text-navy">Edit {vehicle.name}</h1>
      <div className="mt-6">
        <VehicleEditor vehicle={vehicle} />
      </div>
    </div>
  );
}
