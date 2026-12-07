"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ConfirmCard, IconAction, PlusGlyph, SaveGlyph, TrashGlyph } from "./ConfirmCard";

const input = "w-full rounded-sm border border-black/15 px-3 py-2 text-sm";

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
  sortOrder: number;
};

export function VehicleEditor({ vehicle }: { vehicle?: Vehicle }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(vehicle?.image || "");
  const [fileLabel, setFileLabel] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    return () => {
      if (preview.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function onPhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileLabel(file.name);
    setPreview((current) => {
      if (current.startsWith("blob:")) URL.revokeObjectURL(current);
      return URL.createObjectURL(file);
    });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const photo = form.get("photo");
    let image = vehicle?.image || "";

    if (photo instanceof File && photo.size > 0) {
      const upload = new FormData();
      upload.set("file", photo);
      upload.set("slug", String(form.get("slug") || form.get("name") || "vehicle"));
      const up = await fetch("/api/admin/uploads", { method: "POST", body: upload });
      const data = await up.json().catch(() => ({}));
      if (!up.ok) {
        setPending(false);
        setError(data.error || "Could not upload image.");
        return;
      }
      image = data.url;
    }

    if (!image) {
      setPending(false);
      setError("Please upload a vehicle photo.");
      return;
    }

    const payload = {
      name: String(form.get("name") || ""),
      slug: String(form.get("slug") || ""),
      category: String(form.get("category") || ""),
      transmission: String(form.get("transmission") || ""),
      fuel: String(form.get("fuel") || ""),
      seats: Number(form.get("seats")),
      dailyRateUsd: Number(form.get("dailyRateUsd")),
      image,
      description: String(form.get("description") || ""),
      featured: form.get("featured") === "on",
      available: form.get("available") === "on",
      sortOrder: Number(form.get("sortOrder") || 0),
    };
    const res = await fetch(vehicle ? `/api/admin/vehicles/${vehicle.id}` : "/api/admin/vehicles", {
      method: vehicle ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Could not save vehicle.");
      return;
    }
    router.push("/admin/vehicles");
    router.refresh();
  }

  async function onDelete() {
    if (!vehicle) return;
    setPending(true);
    const res = await fetch(`/api/admin/vehicles/${vehicle.id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Could not delete.");
      return;
    }
    setConfirmDelete(false);
    router.push("/admin/vehicles");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-3 rounded-sm border border-black/10 bg-white p-5">
      {error ? <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
      <input name="name" required defaultValue={vehicle?.name} placeholder="Name" className={input} />
      <input name="slug" defaultValue={vehicle?.slug} placeholder="URL slug (optional on create)" className={input} />
      <select name="category" defaultValue={vehicle?.category || "suv"} className={input}>
        <option value="sedan">Sedan</option>
        <option value="suv">SUV</option>
        <option value="hatchback">Hatchback</option>
        <option value="pickup">Pickup</option>
        <option value="minibus">Minibus</option>
      </select>
      <div className="grid grid-cols-2 gap-3">
        <input name="transmission" defaultValue={vehicle?.transmission || "Automatic"} className={input} />
        <input name="fuel" defaultValue={vehicle?.fuel || "Diesel"} className={input} />
        <input name="seats" type="number" defaultValue={String(vehicle?.seats ?? 5)} className={input} />
        <input name="dailyRateUsd" type="number" step="1" defaultValue={String(vehicle?.dailyRateUsd ?? 50)} className={input} />
        <input name="sortOrder" type="number" defaultValue={String(vehicle?.sortOrder ?? 0)} placeholder="Homepage order" className={input} />
      </div>
      <label className="block text-xs font-bold tracking-widest text-muted">
        PHOTO
        {preview ? (
          <img src={preview} alt="" className="mt-2 h-40 w-full rounded-sm border border-black/10 bg-fog object-contain" />
        ) : (
          <span className="mt-2 flex h-40 items-center justify-center rounded-sm border border-dashed border-black/15 bg-fog text-xs font-normal tracking-normal text-muted">
            No photo yet
          </span>
        )}
        <span className="mt-2 flex items-center gap-3 font-normal tracking-normal">
          <span className="inline-flex cursor-pointer items-center rounded-sm bg-navy px-4 py-2 text-xs font-bold tracking-widest text-white">
            CHOOSE PHOTO
            <input
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={onPhotoChange}
              className="sr-only"
            />
          </span>
          <span className="text-xs text-muted">
            {fileLabel || (vehicle ? "Leave empty to keep the current photo." : "JPG, PNG, or WebP. Required.")}
          </span>
        </span>
      </label>
      <textarea name="description" defaultValue={vehicle?.description} rows={4} className={input} />
      <label className="flex items-center gap-2 text-sm">
        <input name="available" type="checkbox" defaultChecked={vehicle ? vehicle.available : true} /> Listed as available
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input name="featured" type="checkbox" defaultChecked={vehicle ? vehicle.featured : false} /> Show on homepage
      </label>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="submit"
          disabled={pending}
          title={vehicle ? "Save" : "Add"}
          aria-label={vehicle ? "Save vehicle" : "Add vehicle"}
          className="inline-flex h-10 items-center gap-2 rounded-sm bg-navy px-4 text-white disabled:opacity-50"
        >
          {pending ? "…" : vehicle ? <SaveGlyph className="h-4 w-4" /> : <PlusGlyph className="h-4 w-4" />}
        </button>
        {vehicle ? (
          <IconAction label="Delete" tone="danger" disabled={pending} onClick={() => setConfirmDelete(true)}>
            <TrashGlyph />
          </IconAction>
        ) : null}
      </div>
      <ConfirmCard
        open={confirmDelete}
        title="Remove vehicle?"
        detail="Takes this car off the public fleet."
        confirmLabel="Delete"
        danger
        pending={pending}
        onCancel={() => setConfirmDelete(false)}
        onConfirm={onDelete}
      />
    </form>
  );
}
