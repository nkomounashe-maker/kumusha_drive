import { prisma } from "@/lib/prisma";
import { VehicleAdminForm } from "@/components/admin/VehicleAdminForm";

export default async function AdminVehiclesPage() {
  const vehicles = await prisma.vehicle.findMany({ orderBy: { name: "asc" } });

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy">Fleet</h1>
      <p className="mt-2 text-sm text-muted">Add vehicles, change rates, or take a car off the road.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <VehicleAdminForm />
        <div className="overflow-x-auto rounded-sm border border-black/10 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">US$/day</th>
                <th className="px-4 py-3">Available</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.id} className="border-t border-black/5">
                  <td className="px-4 py-3 font-semibold text-navy">{v.name}</td>
                  <td className="px-4 py-3 capitalize">{v.category}</td>
                  <td className="px-4 py-3">{v.dailyRateUsd}</td>
                  <td className="px-4 py-3">
                    <VehicleAdminForm vehicle={v} compact />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
