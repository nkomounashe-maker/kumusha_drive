"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ConfirmCard, IconAction, PlusGlyph, SaveGlyph, TrashGlyph } from "./ConfirmCard";

const field =
  "mt-2 w-full rounded-sm border-2 border-navy/12 bg-white px-3.5 py-3 text-sm font-medium text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";
const labelClass = "block text-[10px] font-bold tracking-[0.16em] text-muted";

type Location = { id: string; name: string; city: string; description: string; sortOrder: number };

export function LocationManager({ locations }: { locations: Location[] }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const form = new FormData(e.currentTarget);
    await fetch("/api/admin/locations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        city: form.get("city"),
        description: form.get("description"),
        sortOrder: Number(form.get("sortOrder") || locations.length),
      }),
    });
    setPending(false);
    e.currentTarget.reset();
    router.refresh();
  }

  async function save(id: string, form: FormData) {
    setPending(true);
    await fetch(`/api/admin/locations/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        city: form.get("city"),
        description: form.get("description"),
        sortOrder: Number(form.get("sortOrder") || 0),
      }),
    });
    setPending(false);
    router.refresh();
  }

  async function remove() {
    if (!deleteId) return;
    setPending(true);
    await fetch(`/api/admin/locations/${deleteId}`, { method: "DELETE" });
    setPending(false);
    setDeleteId(null);
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-navy/10 bg-fog/50 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-sm font-extrabold tracking-wide text-navy">Add location</h2>
            <p className="mt-1 text-xs text-muted">Appears in booking pick-up options.</p>
          </div>
          <button
            type="submit"
            form="create-location"
            disabled={pending}
            title="Add"
            aria-label="Add location"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-navy text-white disabled:opacity-50"
          >
            <PlusGlyph />
          </button>
        </div>
        <form id="create-location" onSubmit={create} className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
          <label className={labelClass}>
            NAME
            <input name="name" required placeholder="RG Mugabe International Airport" className={field} />
          </label>
          <label className={labelClass}>
            CITY
            <input name="city" required placeholder="Harare" className={field} />
          </label>
          <label className={`${labelClass} sm:col-span-2`}>
            DESCRIPTION
            <textarea name="description" placeholder="Shown on /locations" rows={3} className={field} />
          </label>
        </form>
      </section>

      <ul className="space-y-4">
        {locations.map((loc, index) => (
          <li key={loc.id}>
            <form
              className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm"
              onSubmit={(e) => {
                e.preventDefault();
                save(loc.id, new FormData(e.currentTarget));
              }}
            >
              <div className="flex items-center justify-between gap-3 border-b border-navy/10 bg-fog/40 px-5 py-3 sm:px-6">
                <p className="text-[10px] font-bold tracking-[0.14em] text-muted">LOCATION {index + 1}</p>
                <div className="flex gap-1.5">
                  <button
                    type="submit"
                    disabled={pending}
                    title="Save"
                    aria-label="Save location"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-navy text-white disabled:opacity-50"
                  >
                    <SaveGlyph />
                  </button>
                  <IconAction label="Delete" tone="danger" disabled={pending} onClick={() => setDeleteId(loc.id)}>
                    <TrashGlyph />
                  </IconAction>
                </div>
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
                <label className={labelClass}>
                  NAME
                  <input name="name" defaultValue={loc.name} className={field} />
                </label>
                <label className={labelClass}>
                  CITY
                  <input name="city" defaultValue={loc.city} className={field} />
                </label>
                <label className={`${labelClass} sm:col-span-2`}>
                  DESCRIPTION
                  <textarea name="description" defaultValue={loc.description} rows={3} className={field} />
                </label>
                <label className={labelClass}>
                  ORDER
                  <input name="sortOrder" type="number" defaultValue={loc.sortOrder} className={field} />
                </label>
              </div>
            </form>
          </li>
        ))}
      </ul>

      <ConfirmCard
        open={Boolean(deleteId)}
        title="Remove location?"
        detail="It will no longer appear in booking pick-up options."
        confirmLabel="Delete"
        danger
        pending={pending}
        onCancel={() => setDeleteId(null)}
        onConfirm={remove}
      />
    </div>
  );
}
