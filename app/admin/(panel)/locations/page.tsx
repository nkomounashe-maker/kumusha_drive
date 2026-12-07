import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { LocationManager } from "@/components/admin/LocationManager";
import { prisma } from "@/lib/prisma";

export default async function AdminLocationsPage() {
  const locations = await prisma.location.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] });
  return (
    <div className="space-y-8">
      <AdminPageHeader
        kicker="FLEET"
        title="Locations"
        description="Pick-up points on the locations page and in the booking widget."
      />
      <LocationManager locations={locations} />
    </div>
  );
}
