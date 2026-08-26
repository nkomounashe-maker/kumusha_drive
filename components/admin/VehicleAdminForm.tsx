"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Vehicle = {
  id: string;
  name: string;
  slug: string;
  category: string;
  transmission: string;
  fuel: string;
  seats: number;
  dailyRateUsd: number;
  image: string;
  description: string;
  available: boolean;
  featured: boolean;
};

export function VehicleAdminForm({ vehicle, compact }: { vehicle?: Vehicle; compact?: boolean }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function toggleAvailable() {
    if (!vehicle) return;
    setPending(true);
    await fetch(`/api/admin/vehicles/${vehicle.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ available: !vehicle.available }),
    });
    setPending(false);
    router.refresh();
  }

  async function onCreate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const form = new FormData(e.currentTarget);
    await fetch("/api/admin/vehicles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        category: form.get("category"),
        transmission: form.get("transmission"),
        fuel: form.get("fuel"),
        seats: Number(form.get("seats")),
        dailyRateUsd: Number(form.get("dailyRateUsd")),
        image: form.get("image"),
        description: form.get("description"),
        featured: form.get("featured") === "on",
      }),
    });
    setPending(false);
    e.currentTarget.reset();
    router.refresh();
  }

  if (compact && vehicle) {
    return (
      <button
        type="button"
        disabled={pending}
        onClick={toggleAvailable}
        className={`rounded-sm px-2 py-1 text-xs font-bold ${
          vehicle.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        }`}
      >
        {vehicle.available ? "On road" : "Off road"}
      </button>
    );
  }

  return (
    <form onSubmit={onCreate} className="space-y-3 rounded-sm border border-black/10 bg-white p-5">
      <h2 className="font-bold text-navy">Add vehicle</h2>
      <input name="name" required placeholder="Name" className="w-full rounded-sm border border-black/15 px-3 py-2 text-sm" />
      <select name="category" className="w-full rounded-sm border border-black/15 px-3 py-2 text-sm">
        <option value="pickup">Pickup</option>
        <option value="suv">SUV</option>
        <option value="hatchback">Hatchback</option>
        <option value="minibus">Minibus</option>
      </select>
      <div className="grid grid-cols-2 gap-3">
        <input name="transmission" defaultValue="Automatic" className="rounded-sm border border-black/15 px-3 py-2 text-sm" />
        <input name="fuel" defaultValue="Diesel" className="rounded-sm border border-black/15 px-3 py-2 text-sm" />
        <input name="seats" type="number" defaultValue={5} className="rounded-sm border border-black/15 px-3 py-2 text-sm" />
        <input name="dailyRateUsd" type="number" step="1" defaultValue={50} className="rounded-sm border border-black/15 px-3 py-2 text-sm" />
      </div>
      <input name="image" placeholder="Image URL" className="w-full rounded-sm border border-black/15 px-3 py-2 text-sm" />
      <textarea name="description" placeholder="Description" rows={3} className="w-full rounded-sm border border-black/15 px-3 py-2 text-sm" />
      <label className="flex items-center gap-2 text-sm">
        <input name="featured" type="checkbox" /> Featured on homepage
      </label>
      <button disabled={pending} className="rounded-sm bg-navy px-4 py-2 text-xs font-bold tracking-widest text-white">
        {pending ? "SAVING…" : "ADD VEHICLE"}
      </button>
    </form>
  );
}
