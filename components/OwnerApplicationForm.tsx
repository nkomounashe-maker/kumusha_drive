"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const input = "mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm";

export function OwnerApplicationForm({ defaultCity = "" }: { defaultCity?: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");
  const [fileLabel, setFileLabel] = useState("");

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
    let image = "";

    if (!(photo instanceof File) || photo.size === 0) {
      setPending(false);
      setError("Please upload a clear photo of the vehicle.");
      return;
    }

    const upload = new FormData();
    upload.set("file", photo);
    upload.set("slug", String(form.get("name") || "partner-vehicle"));
    const up = await fetch("/api/owners/uploads", { method: "POST", body: upload });
    const upData = await up.json().catch(() => ({}));
    if (!up.ok) {
      setPending(false);
      setError(upData.error || "Could not upload image.");
      return;
    }
    image = upData.url;

    const payload = {
      name: String(form.get("name") || ""),
      category: String(form.get("category") || "suv"),
      transmission: String(form.get("transmission") || ""),
      fuel: String(form.get("fuel") || ""),
      seats: Number(form.get("seats")),
      dailyRateUsd: Number(form.get("dailyRateUsd")),
      image,
      description: String(form.get("description") || ""),
      plateNumber: String(form.get("plateNumber") || ""),
      year: String(form.get("year") || ""),
      colour: String(form.get("colour") || ""),
      city: String(form.get("city") || ""),
    };

    const res = await fetch("/api/owners/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Could not submit application.");
      return;
    }
    router.push("/owners");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-4 rounded-sm border border-black/10 bg-white p-5">
      {error ? <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
      <label className="block text-xs font-bold tracking-widest text-muted">
        VEHICLE NAME
        <input name="name" required placeholder="Toyota Fortuner 2021" className={input} />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs font-bold tracking-widest text-muted">
          CATEGORY
          <select name="category" defaultValue="suv" className={input}>
            <option value="sedan">Sedan</option>
            <option value="suv">SUV</option>
            <option value="hatchback">Hatchback</option>
            <option value="pickup">Pickup</option>
            <option value="minibus">Minibus</option>
          </select>
        </label>
        <label className="block text-xs font-bold tracking-widest text-muted">
          NUMBER PLATE
          <input name="plateNumber" required placeholder="AEZ 1234" className={input} />
        </label>
        <label className="block text-xs font-bold tracking-widest text-muted">
          TRANSMISSION
          <input name="transmission" defaultValue="Automatic" className={input} />
        </label>
        <label className="block text-xs font-bold tracking-widest text-muted">
          FUEL
          <input name="fuel" defaultValue="Diesel" className={input} />
        </label>
        <label className="block text-xs font-bold tracking-widest text-muted">
          SEATS
          <input name="seats" type="number" defaultValue="5" min={2} max={20} className={input} />
        </label>
        <label className="block text-xs font-bold tracking-widest text-muted">
          SUGGESTED US$/DAY
          <input name="dailyRateUsd" type="number" step="1" defaultValue="70" min={20} className={input} />
        </label>
        <label className="block text-xs font-bold tracking-widest text-muted">
          YEAR
          <input name="year" type="number" placeholder="2021" className={input} />
        </label>
        <label className="block text-xs font-bold tracking-widest text-muted">
          COLOUR
          <input name="colour" placeholder="White" className={input} />
        </label>
      </div>
      <label className="block text-xs font-bold tracking-widest text-muted">
        WHERE THE CAR IS BASED
        <input name="city" defaultValue={defaultCity} placeholder="Harare" className={input} />
      </label>
      <label className="block text-xs font-bold tracking-widest text-muted">
        DESCRIPTION
        <textarea
          name="description"
          rows={4}
          required
          placeholder="Condition, service history, and the routes it suits."
          className={input}
        />
      </label>
      <label className="block text-xs font-bold tracking-widest text-muted">
        PHOTO
        {preview ? (
          <img src={preview} alt="" className="mt-2 h-40 w-full rounded-sm border border-black/10 bg-fog object-contain" />
        ) : (
          <span className="mt-2 flex h-40 items-center justify-center rounded-sm border border-dashed border-black/15 bg-fog text-xs font-normal tracking-normal text-muted">
            Clear exterior photo required
          </span>
        )}
        <span className="mt-2 flex items-center gap-3 font-normal tracking-normal">
          <span className="inline-flex cursor-pointer items-center rounded-sm bg-navy px-4 py-2 text-xs font-bold tracking-widest text-white">
            CHOOSE PHOTO
            <input
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              required
              onChange={onPhotoChange}
              className="sr-only"
            />
          </span>
          <span className="text-xs text-muted">{fileLabel || "JPG, PNG, or WebP."}</span>
        </span>
      </label>
      <p className="text-sm text-muted">
        A Kumusha agent reviews every submission before the car appears on the public fleet. You will see the decision
        on your owner dashboard.
      </p>
      <button disabled={pending} className="rounded-sm bg-navy px-5 py-3 text-xs font-bold tracking-widest text-white disabled:opacity-60">
        {pending ? "SUBMITTING…" : "SUBMIT FOR REVIEW"}
      </button>
    </form>
  );
}
