"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { RENTAL_TYPES } from "@/lib/constants";
import { calculateTotal, daysBetween, formatUsd } from "@/lib/pricing";
import { RuralRouteNote } from "@/components/RuralRouteNote";

type Vehicle = {
  id: string;
  name: string;
  slug: string;
  dailyRateUsd: number;
  image: string;
};

type Location = { id: string; name: string };

export function BookingForm({
  vehicles,
  locations,
  defaults,
}: {
  vehicles: Vehicle[];
  locations: Location[];
  defaults: {
    vehicle?: string;
    type?: string;
    location?: string;
    pickup?: string;
    time?: string;
    dropoff?: string;
  };
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [vehicleSlug, setVehicleSlug] = useState(defaults.vehicle || vehicles[0]?.slug || "");
  const [rentalType, setRentalType] = useState(defaults.type || "daily");
  const [pickupLocation, setPickupLocation] = useState(defaults.location || locations[0]?.name || "");
  const [dropoffLocation, setDropoffLocation] = useState(defaults.location || locations[0]?.name || "");
  const [pickupDate, setPickupDate] = useState(defaults.pickup || new Date().toISOString().slice(0, 10));
  const [pickupTime, setPickupTime] = useState(defaults.time || "09:00");
  const [dropoffDate, setDropoffDate] = useState(
    defaults.dropoff || new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
  );

  const selected = vehicles.find((v) => v.slug === vehicleSlug);
  const days = useMemo(
    () => daysBetween(new Date(pickupDate), new Date(dropoffDate)),
    [pickupDate, dropoffDate],
  );
  const total = selected ? calculateTotal(selected.dailyRateUsd, days, rentalType) : 0;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(e.currentTarget);
    const payload = {
      vehicleSlug,
      rentalType,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      dropoffDate,
      customerName: String(form.get("customerName") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      licenceNumber: String(form.get("licenceNumber") || ""),
      notes: String(form.get("notes") || ""),
    };

    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Could not complete booking.");
      return;
    }
    router.push(`/book/confirmation?ref=${encodeURIComponent(data.reference)}`);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        {error ? <p className="rounded-sm bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-bold tracking-widest text-muted">
            VEHICLE
            <select
              value={vehicleSlug}
              onChange={(e) => setVehicleSlug(e.target.value)}
              className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm text-navy"
            >
              {vehicles.map((v) => (
                <option key={v.id} value={v.slug}>
                  {v.name} — {formatUsd(v.dailyRateUsd)}/day
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold tracking-widest text-muted">
            RENTAL TYPE
            <select
              value={rentalType}
              onChange={(e) => setRentalType(e.target.value)}
              className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm text-navy"
            >
              {RENTAL_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold tracking-widest text-muted">
            PICK-UP LOCATION
            <select
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm text-navy"
            >
              {locations.map((l) => (
                <option key={l.id} value={l.name}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold tracking-widest text-muted">
            DROP-OFF LOCATION
            <select
              value={dropoffLocation}
              onChange={(e) => setDropoffLocation(e.target.value)}
              className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm text-navy"
            >
              {locations.map((l) => (
                <option key={l.id} value={l.name}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-bold tracking-widest text-muted">
            PICK-UP DATE
            <input
              type="date"
              required
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm text-navy"
            />
          </label>
          <label className="text-xs font-bold tracking-widest text-muted">
            PICK-UP TIME
            <input
              type="time"
              required
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm text-navy"
            />
          </label>
          <label className="text-xs font-bold tracking-widest text-muted sm:col-span-2">
            DROP-OFF DATE
            <input
              type="date"
              required
              min={pickupDate}
              value={dropoffDate}
              onChange={(e) => setDropoffDate(e.target.value)}
              className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm text-navy"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-bold tracking-widest text-muted">
            FULL NAME
            <input name="customerName" required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
          </label>
          <label className="text-xs font-bold tracking-widest text-muted">
            EMAIL
            <input name="email" type="email" required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
          </label>
          <label className="text-xs font-bold tracking-widest text-muted">
            PHONE
            <input name="phone" required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
          </label>
          <label className="text-xs font-bold tracking-widest text-muted">
            DRIVER&apos;S LICENCE NUMBER
            <input name="licenceNumber" required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
          </label>
          <label className="text-xs font-bold tracking-widest text-muted sm:col-span-2">
            NOTES
            <textarea name="notes" rows={4} className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
          </label>
        </div>
      </div>

      <aside className="order-first h-fit overflow-hidden rounded-sm bg-navy text-white lg:sticky lg:top-24 lg:order-none">
        {selected?.image ? (
          <div className="relative h-52 bg-[#e8eef4] sm:h-60">
            <div className="absolute inset-4">
              <Image
                src={selected.image}
                alt={selected.name}
                fill
                className="object-contain"
                sizes="(min-width: 1024px) 28vw, 100vw"
              />
            </div>
          </div>
        ) : null}
        <div className="p-6">
        <h2 className="text-sm font-bold tracking-[0.16em] text-gold">BOOKING SUMMARY</h2>
        <p className="mt-4 text-lg font-bold">{selected?.name}</p>
        <dl className="mt-4 space-y-2 text-sm text-white/80">
          <div className="flex justify-between gap-4">
            <dt>Days</dt>
            <dd>{days}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>Type</dt>
            <dd className="capitalize">{rentalType}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>Daily rate</dt>
            <dd>{selected ? formatUsd(selected.dailyRateUsd) : "—"}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-white/15 pt-3 font-bold text-white">
            <dt>Estimated total</dt>
            <dd>{formatUsd(total)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-xs text-white/60">
          Rates in USD. Pay the full amount by EcoCash or card to guarantee the car. An unpaid reservation can be taken
          by the first customer who pays.
        </p>
        <button
          type="submit"
          disabled={pending || !selected}
          className="mt-6 w-full rounded-sm bg-gold py-3 text-sm font-extrabold tracking-[0.12em] text-navy hover:bg-gold-light disabled:opacity-60"
        >
          {pending ? "SUBMITTING…" : "RESERVE YOUR CAR"}
        </button>
        <RuralRouteNote className="mt-4 text-xs leading-relaxed text-white/65 [&_a]:text-gold [&_a]:hover:text-gold-light" />
        </div>
      </aside>
    </form>
  );
}
